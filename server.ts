import express, { type Request, type Response, type NextFunction } from "express";
import path from "path";
import http from "http";
import https from "https";
import crypto from "crypto";
import dns from "dns";
import fs from "fs";
import net from "net";
import dotenv from "dotenv";

dotenv.config();

type ServiceCategory = "FRP" | "Unlock" | "iCloud" | "MDM" | "IMEI" | "Server" | "Remote" | "File" | string;
type ServiceProvider = "dhru" | string;
type CustomApiType = "dhru" | "json";
type CustomApiAuthMode = "none" | "bearer" | "header" | "query";

interface RemoteGsmService {
  id: string;
  apiId: string;
  name: string;
  description: string;
  price: number;
  basePrice: number;
  category: ServiceCategory;
  groupName: string;
  deliveryTime: string;
  status: "active" | "inactive";
  provider: ServiceProvider;
}

interface DhruConfig {
  apiUrl: string;
  username: string;
  apiKey: string;
  source: "runtime" | "env" | "none";
}

interface CustomApiSourceRecord {
  id: string;
  companyName: string;
  serviceGroupName: string;
  apiType: CustomApiType;
  apiUrl: string;
  username: string;
  apiKey: string;
  authMode: CustomApiAuthMode;
  authHeaderName: string;
  httpMethod: "GET" | "POST";
  orderUrl: string;
  profitMargin: number;
  lastServiceCount: number;
  createdAt: string;
}

interface FirebaseCertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
  rawToken: string;
}

const BOOTSTRAP_ADMIN_EMAIL = "okwerokteltel@gmail.com";

function loadFirebaseAppletConfig(): { projectId: string; firestoreDatabaseId: string } {
  try {
    const configPath = path.join(process.cwd(), "firebase-applet-config.json");
    if (fs.existsSync(configPath)) {
      const raw = JSON.parse(fs.readFileSync(configPath, "utf8"));
      return {
        projectId: String(raw.projectId || process.env.FIREBASE_PROJECT_ID || ""),
        firestoreDatabaseId: String(raw.firestoreDatabaseId || "(default)"),
      };
    }
  } catch (err) {
    console.warn("Could not read firebase-applet-config.json:", err);
  }
  return {
    projectId: String(process.env.FIREBASE_PROJECT_ID || ""),
    firestoreDatabaseId: String(process.env.FIRESTORE_DATABASE_ID || "(default)"),
  };
}

const FIREBASE_CONFIG = loadFirebaseAppletConfig();
let firebaseCertCache: FirebaseCertCache = { certs: {}, expiresAt: 0 };

// Server-side in-memory DHRU config (never exposed back to clients in plaintext)
let runtimeDhruConfig: { apiUrl: string; username: string; apiKey: string } | null = null;

// Server-side Custom Named API Sources (never exposes raw API keys back to clients)
const customApiSources = new Map<string, CustomApiSourceRecord>();
const CUSTOM_APIS_STORE_PATH = path.join(process.cwd(), ".data", "custom-apis.json");

function deriveCompanyNameFromUrl(apiUrl: string, fallback = "Custom Provider"): string {
  try {
    const host = new URL(apiUrl).hostname.replace(/^www\./i, "").trim();
    if (!host) return fallback;
    const base = host.split(".")[0] || host;
    return (base.charAt(0).toUpperCase() + base.slice(1)).slice(0, 80);
  } catch {
    return fallback.slice(0, 80);
  }
}

function saveCustomApiSourcesToDisk() {
  try {
    const dir = path.dirname(CUSTOM_APIS_STORE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    }
    const payload = Array.from(customApiSources.values());
    fs.writeFileSync(CUSTOM_APIS_STORE_PATH, JSON.stringify(payload, null, 2), { encoding: "utf8", mode: 0o600 });
  } catch (err) {
    console.warn("Could not persist custom API sources to disk:", err);
  }
}

function loadCustomApiSourcesFromDisk() {
  try {
    if (!fs.existsSync(CUSTOM_APIS_STORE_PATH)) return;
    const raw = fs.readFileSync(CUSTOM_APIS_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const apiUrl = String(entry.apiUrl || "").trim();
      if (!apiUrl) continue;
      const cleanId = String(entry.id || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 12);
      if (!cleanId) continue;
      const serviceGroupName = String(entry.serviceGroupName || "").trim().slice(0, 80) || deriveCompanyNameFromUrl(apiUrl);
      const companyName =
        String(entry.companyName || "").trim().slice(0, 80) ||
        deriveCompanyNameFromUrl(apiUrl, serviceGroupName);
      customApiSources.set(cleanId, {
        id: cleanId,
        companyName,
        serviceGroupName,
        apiType: entry.apiType === "dhru" || entry.apiType === "json" ? entry.apiType : "dhru",
        apiUrl: apiUrl.replace(/\/+$/, ""),
        username: String(entry.username || "").trim(),
        apiKey: String(entry.apiKey || "").trim(),
        authMode:
          entry.authMode === "bearer" || entry.authMode === "header" || entry.authMode === "query"
            ? entry.authMode
            : "none",
        authHeaderName: String(entry.authHeaderName || "X-API-Key").trim(),
        httpMethod: entry.httpMethod === "POST" ? "POST" : "GET",
        orderUrl: String(entry.orderUrl || "").trim(),
        profitMargin: Math.min(500, Math.max(0, Number(entry.profitMargin) || 0)),
        lastServiceCount: Math.max(0, Number(entry.lastServiceCount) || 0),
        createdAt: String(entry.createdAt || new Date().toISOString()),
      });
    }
  } catch (err) {
    console.warn("Could not load custom API sources from disk:", err);
  }
}

function seedCustomApiSourcesFromEnv() {
  const rawJson = (process.env.CUSTOM_API_SOURCES_JSON || "").trim();
  if (!rawJson) return;
  try {
    const parsed = JSON.parse(rawJson);
    if (!Array.isArray(parsed)) return;
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const serviceGroupName = String(entry.serviceGroupName || "").trim().slice(0, 80);
      const apiUrl = String(entry.apiUrl || "").trim();
      const apiType: CustomApiType =
        entry.apiType === "dhru" || entry.apiType === "json"
          ? entry.apiType
          : "json";
      if ((!serviceGroupName && !entry.companyName) || !apiUrl) continue;
      const cleanId =
        String(entry.id || "")
          .replace(/[^a-zA-Z0-9_-]/g, "")
          .slice(0, 12) || crypto.randomBytes(5).toString("hex");
      const companyName =
        String(entry.companyName || "").trim().slice(0, 80) ||
        deriveCompanyNameFromUrl(apiUrl, serviceGroupName || "Custom Provider");
      customApiSources.set(cleanId, {
        id: cleanId,
        companyName,
        serviceGroupName: serviceGroupName || companyName,
        apiType,
        apiUrl: apiUrl.replace(/\/+$/, ""),
        username: String(entry.username || "").trim(),
        apiKey: String(entry.apiKey || "").trim(),
        authMode:
          entry.authMode === "bearer" || entry.authMode === "header" || entry.authMode === "query"
            ? entry.authMode
            : "none",
        authHeaderName: String(entry.authHeaderName || "X-API-Key").trim(),
        httpMethod: entry.httpMethod === "POST" ? "POST" : "GET",
        orderUrl: String(entry.orderUrl || "").trim(),
        profitMargin: Math.min(500, Math.max(0, Number(entry.profitMargin) || 0)),
        lastServiceCount: 0,
        createdAt: new Date().toISOString(),
      });
    }
  } catch (err) {
    console.warn("Could not parse CUSTOM_API_SOURCES_JSON:", err);
  }
}
seedCustomApiSourcesFromEnv();
loadCustomApiSourcesFromDisk();

function isHttpUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isPrivateOrReservedIp(ip: string): boolean {
  if (!ip) return true;
  const cleanIp = ip.toLowerCase();

  // Handle IPv4-mapped IPv6 addresses like ::ffff:127.0.0.1
  if (cleanIp.startsWith("::ffff:")) {
    const v4Part = cleanIp.slice(7);
    if (net.isIPv4(v4Part)) return isPrivateOrReservedIp(v4Part);
  }

  if (net.isIPv4(cleanIp)) {
    const parts = cleanIp.split(".").map(Number);
    if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
    const [a, b] = parts;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 127) return true; // 127.0.0.0/8 loopback
    if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local / cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
    if (a >= 224) return true; // multicast / reserved
    return false;
  }

  if (net.isIPv6(cleanIp)) {
    if (cleanIp === "::" || cleanIp === "::1") return true;
    if (cleanIp.startsWith("fe80:") || cleanIp.startsWith("fc") || cleanIp.startsWith("fd")) return true;
    if (cleanIp.startsWith("ff")) return true; // multicast
    return false;
  }

  return true;
}

async function validateExternalHttpUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error("Invalid server URL format.");
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    throw new Error("Only http and https URLs are permitted.");
  }

  if (parsed.username || parsed.password) {
    throw new Error("URLs with embedded credentials are not permitted.");
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal")
  ) {
    throw new Error("Local or internal hostnames are not permitted.");
  }

  if (net.isIP(host)) {
    if (isPrivateOrReservedIp(host)) {
      throw new Error("Private or loopback IP addresses are not permitted.");
    }
    return parsed;
  }

  const records = await dns.promises.lookup(host, { all: true }).catch(() => []);
  if (records.length === 0) {
    throw new Error(`Could not resolve hostname: ${host}`);
  }
  for (const record of records) {
    if (isPrivateOrReservedIp(record.address)) {
      throw new Error("Target host resolves to a restricted private/loopback IP address.");
    }
  }

  return parsed;
}

function getHttpJson(url: string): Promise<{ status: number; headers: http.IncomingHttpHeaders; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const transport = parsed.protocol === "http:" ? http : https;
    const req = transport.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === "http:" ? 80 : 443),
        path: `${parsed.pathname}${parsed.search}`,
        method: "GET",
        headers: { Accept: "application/json" },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            headers: res.headers,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(10000, () => req.destroy(new Error("Request timed out")));
    req.end();
  });
}

function getHttpJsonWithAuth(
  url: string,
  bearerToken: string
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(url);
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: 443,
        path: `${parsed.pathname}${parsed.search}`,
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${bearerToken}`,
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(10000, () => req.destroy(new Error("Firestore auth verification timed out")));
    req.end();
  });
}

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (now < firebaseCertCache.expiresAt && Object.keys(firebaseCertCache.certs).length > 0) {
    return firebaseCertCache.certs;
  }

  const res = await getHttpJson(
    "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"
  );
  if (res.status < 200 || res.status >= 300) {
    throw new Error("Failed to fetch Firebase public certificates");
  }

  const certs = JSON.parse(res.body) as Record<string, string>;
  const cacheControl = String(res.headers["cache-control"] || "");
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlMs = maxAgeMatch ? Math.max(60, Number(maxAgeMatch[1])) * 1000 : 3600 * 1000;

  firebaseCertCache = {
    certs,
    expiresAt: now + ttlMs,
  };
  return certs;
}

function decodeBase64Url(input: string): Buffer {
  const normalized = input.replace(/-/g, "+").replace(/_/g, "/");
  const padding = normalized.length % 4 === 0 ? "" : "=".repeat(4 - (normalized.length % 4));
  return Buffer.from(normalized + padding, "base64");
}

async function verifyFirebaseIdToken(idToken: string): Promise<VerifiedFirebaseUser> {
  if (!FIREBASE_CONFIG.projectId) {
    throw new Error("Firebase projectId is not configured on the server.");
  }

  const parts = idToken.split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid authentication token format.");
  }

  const [headerB64, payloadB64, sigB64] = parts;
  const header = JSON.parse(decodeBase64Url(headerB64).toString("utf8"));
  const payload = JSON.parse(decodeBase64Url(payloadB64).toString("utf8"));

  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Invalid token signature algorithm.");
  }

  const certs = await getFirebasePublicCerts();
  const certPem = certs[String(header.kid)];
  if (!certPem) {
    throw new Error("Unknown token signing key.");
  }

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();
  const signatureOk = verifier.verify(certPem, decodeBase64Url(sigB64));
  if (!signatureOk) {
    throw new Error("Authentication token signature verification failed.");
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const expectedIssuer = `https://securetoken.google.com/${FIREBASE_CONFIG.projectId}`;

  if (payload.aud !== FIREBASE_CONFIG.projectId) {
    throw new Error("Authentication token audience mismatch.");
  }
  if (payload.iss !== expectedIssuer) {
    throw new Error("Authentication token issuer mismatch.");
  }
  if (typeof payload.exp !== "number" || payload.exp <= nowSec) {
    throw new Error("Authentication token has expired.");
  }
  if (typeof payload.iat !== "number" || payload.iat > nowSec + 300) {
    throw new Error("Authentication token issued-at timestamp is invalid.");
  }
  if (typeof payload.sub !== "string" || payload.sub.length === 0 || payload.sub.length > 128) {
    throw new Error("Authentication token subject is invalid.");
  }

  return {
    uid: payload.sub,
    email: String(payload.email || ""),
    emailVerified: Boolean(payload.email_verified),
    rawToken: idToken,
  };
}

function extractBearerToken(req: Request): string {
  const header = String(req.headers.authorization || "");
  if (header.startsWith("Bearer ")) {
    return header.slice(7).trim();
  }
  return "";
}

async function checkUserIsAdmin(user: VerifiedFirebaseUser): Promise<boolean> {
  if (user.email === BOOTSTRAP_ADMIN_EMAIL && user.emailVerified) {
    return true;
  }

  // Verify role from Firestore using the caller's own ID token (Starter Tier compatible)
  if (!FIREBASE_CONFIG.projectId) return false;
  const dbId = encodeURIComponent(FIREBASE_CONFIG.firestoreDatabaseId || "(default)");
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    FIREBASE_CONFIG.projectId
  )}/databases/${dbId}/documents/users/${encodeURIComponent(user.uid)}`;

  try {
    const res = await getHttpJsonWithAuth(url, user.rawToken);
    if (res.status !== 200) return false;
    const docData = JSON.parse(res.body);
    return docData?.fields?.role?.stringValue === "admin";
  } catch {
    return false;
  }
}

async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      const msg = "Authentication required.";
      return res.status(401).json({ success: false, error: msg, message: msg });
    }
    const verified = await verifyFirebaseIdToken(token);
    (req as any).authUser = verified;
    return next();
  } catch (err: any) {
    const msg = err?.message || "Unauthorized.";
    return res.status(401).json({ success: false, error: msg, message: msg });
  }
}

async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  try {
    const token = extractBearerToken(req);
    if (!token) {
      const msg = "Admin authentication required.";
      return res.status(401).json({ success: false, error: msg, message: msg });
    }
    const verified = await verifyFirebaseIdToken(token);
    const isAdmin = await checkUserIsAdmin(verified);
    if (!isAdmin) {
      const msg = "Administrator access required.";
      return res.status(403).json({ success: false, error: msg, message: msg });
    }
    (req as any).authUser = verified;
    return next();
  } catch (err: any) {
    const msg = err?.message || "Unauthorized.";
    return res.status(401).json({ success: false, error: msg, message: msg });
  }
}

function normalizeDhruEndpointUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  const parsed = new URL(trimmed);
  if (parsed.pathname.toLowerCase().endsWith(".php")) {
    return parsed.toString();
  }
  parsed.pathname = `${parsed.pathname.replace(/\/+$/, "")}/api/index.php`;
  return parsed.toString();
}

function parseDhruConnectionString(raw: string): { apiUrl: string; username: string; apiKey: string } | null {
  const parts = raw
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (parts.length < 3) return null;
  const [rawUrl, username, apiKey] = parts;
  if (!isHttpUrl(rawUrl) || !username || !apiKey) return null;
  return {
    apiUrl: rawUrl.replace(/\/+$/, ""),
    username,
    apiKey,
  };
}

function getDhruConfig(): DhruConfig {
  if (runtimeDhruConfig?.apiUrl && runtimeDhruConfig?.username && runtimeDhruConfig?.apiKey) {
    return {
      apiUrl: runtimeDhruConfig.apiUrl,
      username: runtimeDhruConfig.username,
      apiKey: runtimeDhruConfig.apiKey,
      source: "runtime",
    };
  }

  const connStr = (process.env.DHRU_CONNECTION_STRING || "").trim();
  if (connStr) {
    const parsed = parseDhruConnectionString(connStr);
    if (parsed) {
      return { ...parsed, source: "env" };
    }
  }

  const apiUrl = (
    process.env.DHRU_API_URL ||
    process.env.REGIONUNLOCKER_API_URL ||
    (process.env.PROVIDER_USERNAME ? process.env.PROVIDER_API_URL : "") ||
    ""
  ).trim();
  const username = (
    process.env.DHRU_USERNAME ||
    process.env.REGIONUNLOCKER_USERNAME ||
    process.env.PROVIDER_USERNAME ||
    ""
  ).trim();
  const apiKey = (
    process.env.DHRU_API_KEY ||
    process.env.REGIONUNLOCKER_API_KEY ||
    (process.env.PROVIDER_USERNAME ? process.env.PROVIDER_API_KEY : "") ||
    ""
  ).trim();

  if (isHttpUrl(apiUrl) && username && apiKey) {
    return {
      apiUrl: apiUrl.replace(/\/+$/, ""),
      username,
      apiKey,
      source: "env",
    };
  }

  return {
    apiUrl: isHttpUrl(apiUrl) ? apiUrl : "https://regionunlocker.com/public",
    username,
    apiKey: "",
    source: "none",
  };
}

function maskApiKey(key: string): string {
  const clean = key.trim();
  if (!clean) return "";
  if (clean.length <= 8) return "••••••••";
  return `${clean.slice(0, 4)}-••••-••••-${clean.slice(-4)}`;
}

function decodeXml(input: string): string {
  if (!input) return "";
  let text = input.trim();
  if (text.startsWith("<![CDATA[") && text.endsWith("]]>")) {
    text = text.slice(9, -3);
  }
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .trim();
}

function extractTag(xml: string, tagName: string): string {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`<${escaped}>([\\s\\S]*?)<\\/${escaped}>`, "i");
  const match = xml.match(regex);
  return match ? decodeXml(match[1]) : "";
}

function classifyCategory(groupName: string, toolName: string): ServiceCategory {
  const combined = `${groupName} ${toolName}`.toLowerCase();
  if (combined.includes("frp") || combined.includes("google lock") || combined.includes("reactivation") || combined.includes("samsung account")) {
    return "FRP";
  }
  if (combined.includes("icloud") || combined.includes("fmi") || combined.includes("activation lock") || combined.includes("apple id")) {
    return "iCloud";
  }
  if (combined.includes("mdm") || combined.includes("knox") || combined.includes("kg lock") || combined.includes("payjoy")) {
    return "MDM";
  }
  if (combined.includes("remote") || combined.includes("usb") || combined.includes("teamviewer") || combined.includes("redirector")) {
    return "Remote";
  }
  if (
    combined.includes("server") ||
    combined.includes("credits") ||
    combined.includes("credit") ||
    combined.includes("activation") ||
    combined.includes("box") ||
    combined.includes("dongle") ||
    combined.includes("license") ||
    combined.includes("tool") ||
    combined.includes("logs")
  ) {
    return "Server";
  }
  if (combined.includes("file") || combined.includes("firmware") || combined.includes("flash") || combined.includes("dump") || combined.includes("cert")) {
    return "File";
  }
  if (combined.includes("check") || combined.includes("info") || combined.includes("gsx") || combined.includes("warranty") || combined.includes("carrier")) {
    return "IMEI";
  }
  return "Unlock";
}

function postFormRequest(
  targetUrl: string,
  formBody: string,
  options?: { family?: 4 | 6; accept?: string }
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const transport = parsed.protocol === "http:" ? http : https;
    const req = transport.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === "http:" ? 80 : 443),
        path: `${parsed.pathname}${parsed.search}`,
        method: "POST",
        family: options?.family,
        headers: {
          "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
          "Accept": options?.accept || "application/json, application/xml, text/xml, */*",
          "User-Agent": "GSM-Elite-Hub/1.0",
          "Content-Length": Buffer.byteLength(formBody, "utf8"),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(25000, () => {
      req.destroy(new Error("Provider API request timed out"));
    });
    req.write(formBody);
    req.end();
  });
}

function formatDhruError(errObj: any): string {
  if (!errObj) return "Unknown provider error";
  if (typeof errObj === "string") return errObj;
  if (Array.isArray(errObj)) {
    return errObj.map(formatDhruError).filter(Boolean).join(" | ") || "Unknown provider error";
  }
  if (typeof errObj === "object") {
    if (errObj.MESSAGE) return formatDhruError(errObj.MESSAGE);
    if (errObj.message) return formatDhruError(errObj.message);
    return Object.entries(errObj)
      .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : formatDhruError(v)}`)
      .join(" | ");
  }
  return String(errObj);
}

async function callDhruApi(
  action: string,
  params: Record<string, string> = {},
  override?: { apiUrl: string; username: string; apiKey: string }
) {
  const cfg = override
    ? { ...override, source: "runtime" as const }
    : getDhruConfig();

  if (!cfg.apiUrl || !cfg.username || !cfg.apiKey) {
    return {
      ok: false as const,
      configured: false,
      error: "DHRU / RegionUnlocker connection credentials are not configured on the server.",
    };
  }

  const endpointUrl = normalizeDhruEndpointUrl(cfg.apiUrl);
  await validateExternalHttpUrl(endpointUrl);

  const formBody = new URLSearchParams({
    username: cfg.username,
    apiaccesskey: cfg.apiKey,
    action,
    requestformat: "JSON",
    ...params,
  }).toString();

  let response = await postFormRequest(endpointUrl, formBody, {
    family: 4,
    accept: "application/json, text/plain, */*",
  }).catch(async () =>
    postFormRequest(endpointUrl, formBody, { accept: "application/json, text/plain, */*" })
  );

  if (response.status >= 300 && response.status < 400) {
    return {
      ok: false as const,
      configured: true,
      error: `DHRU API redirected (HTTP ${response.status}). Verify the exact API URL.`,
    };
  }

  if (response.status < 200 || response.status >= 300) {
    return {
      ok: false as const,
      configured: true,
      error: `DHRU API HTTP ${response.status}: ${response.body.slice(0, 200)}`,
    };
  }

  const rawText = response.body.trim().replace(/^\uFEFF/, "");
  const jsonStart = rawText.indexOf("{");
  let parsed: any = null;
  if (jsonStart !== -1) {
    try {
      parsed = JSON.parse(rawText.slice(jsonStart));
    } catch {
      parsed = null;
    }
  }

  if (!parsed) {
    const xmlError = extractTag(rawText, "MESSAGE") || extractTag(rawText, "Error");
    return {
      ok: false as const,
      configured: true,
      error: xmlError || `Unexpected response from DHRU server: ${rawText.slice(0, 200)}`,
    };
  }

  if (parsed.ERROR) {
    return {
      ok: false as const,
      configured: true,
      error: formatDhruError(parsed.ERROR),
    };
  }

  return {
    ok: true as const,
    configured: true,
    data: parsed,
  };
}

function asArray<T>(val: T | T[] | Record<string, T> | undefined | null): T[] {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === "object") return Object.values(val);
  return [];
}

function parseDhruServiceList(
  json: any,
  kind: "imei" | "server" | "file",
  marginPercent = 0
): RemoteGsmService[] {
  const services: RemoteGsmService[] = [];
  const seenIds = new Set<string>();

  const successEntries = asArray<any>(json?.SUCCESS);
  const candidates: any[] = [];

  for (const entry of successEntries) {
    if (!entry || typeof entry !== "object") continue;
    if (entry.LIST) candidates.push(entry.LIST);
    if (entry.SERVICES) candidates.push(entry.SERVICES);
    if (entry.DATA?.LIST) candidates.push(entry.DATA.LIST);
    if (entry.DATA?.SERVICES) candidates.push(entry.DATA.SERVICES);
  }
  if (json?.LIST) candidates.push(json.LIST);

  const pushServiceItem = (item: any, groupName: string) => {
    if (!item || typeof item !== "object") return;
    const apiId = String(item.SERVICEID ?? item.ID ?? item.serviceid ?? "").trim();
    const rawName = String(item.SERVICENAME ?? item.NAME ?? item.servicename ?? "").trim();
    if (!apiId || !rawName) return;

    const cleanApiId = apiId.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 90);
    const docId = `dhru_${kind}_${cleanApiId}`.slice(0, 120);
    if (seenIds.has(docId)) return;
    seenIds.add(docId);

    const rawCredits = parseFloat(String(item.CREDIT ?? item.PRICE ?? item.credit ?? "0").replace(/[^0-9.-]/g, ""));
    const basePrice = Number.isFinite(rawCredits) && rawCredits >= 0 ? rawCredits : 0;
    const finalPrice = Math.max(
      0,
      Math.round(basePrice * (1 + Math.max(0, marginPercent) / 100) * 100) / 100
    );

    const deliveryTime = String(item.TIME ?? item.DELIVERYTIME ?? item.time ?? "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 95);

    const rawInfo = String(item.INFO ?? item.SERVICEDESCRIPTION ?? item.DESCRIPTION ?? item.info ?? "");
    const cleanDescription = (
      rawInfo || `${groupName || "RegionUnlocker"} • Server Tool #${apiId}`
    )
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 950);

    const category: ServiceCategory =
      kind === "server"
        ? "Server"
        : kind === "file"
        ? "File"
        : classifyCategory(groupName, rawName);

    services.push({
      id: docId,
      apiId,
      name: rawName.slice(0, 295),
      description: cleanDescription,
      price: finalPrice,
      basePrice,
      category,
      groupName: String(groupName || "RegionUnlocker").slice(0, 195),
      deliveryTime,
      status: "active",
      provider: "dhru",
    });
  };

  const inspectGroupContainer = (container: any, fallbackGroupName = "General Services") => {
    if (!container || typeof container !== "object") return;

    // Case 1: { Category: [...] } or { Category: { GROUPNAME, SERVICES } }
    if ("Category" in container) {
      for (const cat of asArray<any>(container.Category)) {
        inspectGroupContainer(cat, fallbackGroupName);
      }
      return;
    }

    // Case 2: Group object containing SERVICES (and optional GROUPNAME)
    if ("SERVICES" in container && container.SERVICES && typeof container.SERVICES === "object") {
      const gName = String(container.GROUPNAME || container.NAME || fallbackGroupName).trim();
      const srvContainer = container.SERVICES;
      if ("Service" in srvContainer) {
        for (const item of asArray<any>(srvContainer.Service)) {
          pushServiceItem(item, gName);
        }
      } else {
        for (const item of asArray<any>(srvContainer)) {
          if (item && typeof item === "object" && ("SERVICEID" in item || "SERVICENAME" in item || "ID" in item)) {
            pushServiceItem(item, gName);
          }
        }
      }
      return;
    }

    // Case 3: Direct service object
    if ("SERVICEID" in container || "SERVICENAME" in container) {
      pushServiceItem(container, fallbackGroupName);
      return;
    }

    // Case 4: Map of groups { "Group Name / ID": { GROUPNAME, SERVICES } }
    for (const [key, val] of Object.entries(container)) {
      if (val && typeof val === "object") {
        const nextGroupName =
          typeof (val as any).GROUPNAME === "string" && (val as any).GROUPNAME.trim()
            ? (val as any).GROUPNAME.trim()
            : isNaN(Number(key))
            ? key
            : fallbackGroupName;
        inspectGroupContainer(val, nextGroupName);
      }
    }
  };

  for (const candidate of candidates) {
    inspectGroupContainer(candidate);
  }

  return services;
}

async function fetchDhruAllServices(
  marginPercent = 0,
  override?: { apiUrl: string; username: string; apiKey: string }
) {
  const [imeiRes, serverRes, fileRes] = await Promise.all([
    callDhruApi("imeiservicelist", {}, override),
    callDhruApi("serverservicelist", {}, override),
    callDhruApi("fileservicelist", {}, override),
  ]);

  if (!imeiRes.ok && !serverRes.ok && !fileRes.ok) {
    return {
      ok: false as const,
      configured: imeiRes.configured || serverRes.configured || fileRes.configured,
      error: imeiRes.error || serverRes.error || fileRes.error,
      services: [] as RemoteGsmService[],
    };
  }

  const allServices: RemoteGsmService[] = [];
  const seen = new Set<string>();

  const append = (list: RemoteGsmService[]) => {
    for (const srv of list) {
      if (!seen.has(srv.id)) {
        seen.add(srv.id);
        allServices.push(srv);
      }
    }
  };

  if (imeiRes.ok) append(parseDhruServiceList(imeiRes.data, "imei", marginPercent));
  if (serverRes.ok) append(parseDhruServiceList(serverRes.data, "server", marginPercent));
  if (fileRes.ok) append(parseDhruServiceList(fileRes.data, "file", marginPercent));

  return {
    ok: true as const,
    configured: true,
    services: allServices,
  };
}

function serializeCustomApiSource(src: CustomApiSourceRecord) {
  return {
    id: src.id,
    companyName: src.companyName || deriveCompanyNameFromUrl(src.apiUrl, src.serviceGroupName),
    serviceGroupName: src.serviceGroupName,
    apiType: src.apiType,
    apiUrl: src.apiUrl,
    username: src.username,
    maskedKey: maskApiKey(src.apiKey),
    authMode: src.authMode,
    authHeaderName: src.authHeaderName,
    httpMethod: src.httpMethod,
    orderUrl: src.orderUrl,
    profitMargin: src.profitMargin,
    lastServiceCount: src.lastServiceCount,
    createdAt: src.createdAt,
  };
}

function requestExternalJson(
  targetUrl: string,
  options: {
    method?: "GET" | "POST";
    headers?: Record<string, string>;
    body?: string;
  } = {}
): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    const parsed = new URL(targetUrl);
    const transport = parsed.protocol === "http:" ? http : https;
    const method = options.method || "GET";
    const headers: Record<string, string | number> = {
      Accept: "application/json, text/plain, */*",
      "User-Agent": "GSM-Elite-Hub/1.0",
      ...(options.headers || {}),
    };
    if (options.body && method === "POST") {
      headers["Content-Length"] = Buffer.byteLength(options.body, "utf8");
      if (!headers["Content-Type"]) {
        headers["Content-Type"] = "application/json; charset=UTF-8";
      }
    }
    const req = transport.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === "http:" ? 80 : 443),
        path: `${parsed.pathname}${parsed.search}`,
        method,
        headers,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (c) => chunks.push(Buffer.isBuffer(c) ? c : Buffer.from(c)));
        res.on("end", () => {
          resolve({
            status: res.statusCode || 500,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(25000, () => req.destroy(new Error("Custom API request timed out")));
    if (options.body && method === "POST") {
      req.write(options.body);
    }
    req.end();
  });
}

function extractJsonServiceItems(payload: any): any[] {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (typeof payload !== "object") return [];

  const directKeys = ["services", "data", "items", "results", "list", "tools", "products", "catalog", "records"];
  for (const key of directKeys) {
    const val = payload[key];
    if (Array.isArray(val)) return val;
    if (val && typeof val === "object") {
      const nested = extractJsonServiceItems(val);
      if (nested.length > 0) return nested;
    }
  }

  for (const val of Object.values(payload)) {
    if (Array.isArray(val) && val.length > 0 && typeof val[0] === "object") {
      return val;
    }
  }

  return [];
}

async function fetchCustomJsonServices(
  src: CustomApiSourceRecord,
  marginPercent: number
): Promise<{ ok: true; services: RemoteGsmService[] } | { ok: false; error: string }> {
  const parsedUrl = await validateExternalHttpUrl(src.apiUrl);
  const headers: Record<string, string> = {};

  if (src.apiKey) {
    if (src.authMode === "bearer") {
      headers.Authorization = `Bearer ${src.apiKey}`;
    } else if (src.authMode === "header") {
      const headerName = (src.authHeaderName || "X-API-Key").replace(/[^a-zA-Z0-9-_]/g, "") || "X-API-Key";
      headers[headerName] = src.apiKey;
    } else if (src.authMode === "query") {
      const queryParam = (src.authHeaderName || "api_key").replace(/[^a-zA-Z0-9_.-]/g, "") || "api_key";
      parsedUrl.searchParams.set(queryParam, src.apiKey);
    }
  }

  const response = await requestExternalJson(parsedUrl.toString(), {
    method: src.httpMethod || "GET",
    headers,
    body: src.httpMethod === "POST" ? JSON.stringify({ action: "services" }) : undefined,
  });

  if (response.status < 200 || response.status >= 300) {
    return {
      ok: false,
      error: `Custom API HTTP ${response.status}: ${response.body.slice(0, 200)}`,
    };
  }

  let parsed: any;
  try {
    const cleanText = response.body.trim().replace(/^\uFEFF/, "");
    parsed = JSON.parse(cleanText);
  } catch {
    return {
      ok: false,
      error: "Custom API did not return valid JSON. For DHRU Fusion APIs, switch the protocol selector.",
    };
  }

  const rawItems = extractJsonServiceItems(parsed);
  if (rawItems.length === 0) {
    return {
      ok: false,
      error: "No service items were found in the JSON response.",
    };
  }

  const seenIds = new Set<string>();
  const mapped: RemoteGsmService[] = [];

  rawItems.forEach((item, idx) => {
    if (!item || typeof item !== "object") return;
    const rawApiId = String(
      item.id ?? item.service_id ?? item.serviceId ?? item.SERVICEID ?? item.ID ?? item.code ?? idx + 1
    ).trim();
    const rawName = String(
      item.name ?? item.title ?? item.service_name ?? item.serviceName ?? item.SERVICENAME ?? item.Name ?? ""
    ).trim();
    if (!rawName) return;

    const rawPriceStr = String(
      item.price ?? item.cost ?? item.credits ?? item.credit ?? item.rate ?? item.PRICE ?? item.CREDIT ?? "0"
    ).replace(/[^0-9.-]/g, "");
    const parsedCost = parseFloat(rawPriceStr);
    const basePrice = Number.isFinite(parsedCost) && parsedCost >= 0 ? parsedCost : 0;
    const finalPrice = Math.max(
      0,
      Math.round(basePrice * (1 + Math.max(0, marginPercent) / 100) * 100) / 100
    );

    const cleanApiId = (rawApiId || String(idx + 1)).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80);
    let docId = `capi_${src.id}_${cleanApiId}`.slice(0, 120);
    if (seenIds.has(docId)) {
      docId = `capi_${src.id}_${cleanApiId}_${idx}`.slice(0, 120);
    }
    seenIds.add(docId);

    const rawGroup = String(
      item.group ?? item.groupName ?? item.category ?? item.brand ?? item.GROUPNAME ?? src.serviceGroupName
    ).trim();
    const rawTime = String(
      item.delivery_time ?? item.deliveryTime ?? item.time ?? item.eta ?? item.TIME ?? ""
    )
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 95);
    const rawDesc = String(
      item.description ?? item.info ?? item.details ?? item.SERVICEDESCRIPTION ?? `${src.serviceGroupName} • #${rawApiId}`
    )
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 950);

    mapped.push({
      id: docId,
      apiId: rawApiId.slice(0, 95),
      name: rawName.slice(0, 295),
      description: rawDesc,
      price: finalPrice,
      basePrice,
      category: src.serviceGroupName.slice(0, 80),
      groupName: rawGroup.slice(0, 195),
      deliveryTime: rawTime,
      status: "active",
      provider: `custom_${src.id}`,
    });
  });

  return { ok: true, services: mapped };
}

async function fetchServicesForCustomApiSource(
  src: CustomApiSourceRecord,
  marginOverride?: number
): Promise<{ ok: true; services: RemoteGsmService[] } | { ok: false; error: string }> {
  const margin = Math.max(0, Number(marginOverride ?? src.profitMargin) || 0);
  const targetCategory = src.serviceGroupName.trim().slice(0, 80);
  const providerTag = `custom_${src.id}`;

  if (src.apiType === "dhru") {
    const res = await fetchDhruAllServices(margin, {
      apiUrl: src.apiUrl,
      username: src.username,
      apiKey: src.apiKey,
    });
    if (!res.ok) {
      return { ok: false, error: res.error || "Failed to fetch DHRU services." };
    }
    const remapped = res.services.map((s, idx) => {
      const kindMatch = String(s.id).match(/^dhru_(imei|server|file)_/);
      const kindCode = kindMatch ? kindMatch[1][0] : "s";
      const cleanApiId = String(s.apiId || idx).replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 80);
      return {
        ...s,
        id: `capi_${src.id}_${kindCode}_${cleanApiId}`.slice(0, 120),
        category: targetCategory,
        groupName: (s.groupName || targetCategory).slice(0, 195),
        provider: providerTag,
      };
    });
    return { ok: true, services: remapped };
  }

  return fetchCustomJsonServices(src, margin);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.use((req: Request, res: Response, next: NextFunction) => {
    const origin = String(req.headers.origin || "");
    const allowedOrigins = new Set([
      "https://localhost",
      "http://localhost",
      "capacitor://localhost",
    ]);
    if (process.env.APP_URL) {
      allowedOrigins.add(process.env.APP_URL.replace(/\/+$/, ""));
    }
    if (origin && allowedOrigins.has(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
    }
    if (req.method === "OPTIONS") {
      return res.sendStatus(204);
    }
    next();
  });

  // =========================================================================
  // Secondary Server (DHRU Fusion / RegionUnlocker) Endpoints
  // =========================================================================

  // Public non-sensitive status check (never exposes raw API key)
  app.get("/api/dhru/status", (_req, res) => {
    const cfg = getDhruConfig();
    res.json({
      configured: Boolean(cfg.apiUrl && cfg.username && cfg.apiKey),
      apiUrl: cfg.apiUrl,
      username: cfg.username,
      maskedKey: maskApiKey(cfg.apiKey),
      source: cfg.source,
    });
  });

  // Save & test DHRU / RegionUnlocker server credentials (Admin only, stored in server memory)
  app.post("/api/admin/dhru/config", requireAdmin, async (req, res) => {
    try {
      const { connectionString, apiUrl, username, apiKey } = req.body || {};

      let nextUrl = String(apiUrl || "").trim();
      let nextUser = String(username || "").trim();
      let nextKey = String(apiKey || "").trim();

      if (typeof connectionString === "string" && connectionString.trim()) {
        const parsed = parseDhruConnectionString(connectionString.trim());
        if (!parsed) {
          return res.status(400).json({
            success: false,
            error: "Invalid connection string format. Expected: URL,Username,API_Key",
          });
        }
        nextUrl = parsed.apiUrl;
        nextUser = parsed.username;
        nextKey = parsed.apiKey;
      }

      if (!nextUrl || !nextUser || !nextKey) {
        return res.status(400).json({
          success: false,
          error: "Server URL, Username, and API Key are all required.",
        });
      }

      const normalizedEndpoint = normalizeDhruEndpointUrl(nextUrl);
      await validateExternalHttpUrl(normalizedEndpoint);

      const cleanUrl = nextUrl.replace(/\/+$/, "");
      const testOverride = { apiUrl: cleanUrl, username: nextUser, apiKey: nextKey };

      // Test connection via accountinfo first, fallback to imeiservicelist
      let accountInfo: { credit?: string; currency?: string; mail?: string } | null = null;
      const acctRes = await callDhruApi("accountinfo", {}, testOverride);
      if (acctRes.ok) {
        const info = acctRes.data?.SUCCESS?.[0]?.AccountInfo || acctRes.data?.SUCCESS?.[0]?.accountinfo;
        if (info && typeof info === "object") {
          accountInfo = {
            credit: String(info.creditraw ?? info.credit ?? ""),
            currency: String(info.currency ?? "USD"),
            mail: String(info.mail ?? nextUser),
          };
        }
      } else {
        // Check imeiservicelist directly in case accountinfo is disabled on that provider
        const listRes = await callDhruApi("imeiservicelist", {}, testOverride);
        if (!listRes.ok) {
          return res.status(400).json({
            success: false,
            error: listRes.error || acctRes.error || "Failed to authenticate with remote server.",
          });
        }
      }

      runtimeDhruConfig = testOverride;

      return res.json({
        success: true,
        configured: true,
        apiUrl: cleanUrl,
        username: nextUser,
        maskedKey: maskApiKey(nextKey),
        source: "runtime",
        accountInfo,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        error: error?.message || "Failed to configure remote server.",
      });
    }
  });

  // Clear runtime DHRU credentials (Admin only)
  app.delete("/api/admin/dhru/config", requireAdmin, (_req, res) => {
    runtimeDhruConfig = null;
    const cfg = getDhruConfig();
    res.json({
      success: true,
      configured: Boolean(cfg.apiUrl && cfg.username && cfg.apiKey),
      apiUrl: cfg.apiUrl,
      username: cfg.username,
      maskedKey: maskApiKey(cfg.apiKey),
      source: cfg.source,
    });
  });

  // Fetch live DHRU / RegionUnlocker services with original basePrice
  app.get("/api/dhru/services", async (req, res) => {
    try {
      const marginPercent = Number(req.query.margin || 0) || 0;
      const result = await fetchDhruAllServices(marginPercent);

      if (!result.ok) {
        return res.status(200).json({
          success: false,
          configured: result.configured,
          error: result.error,
          services: [],
        });
      }

      return res.json({
        success: true,
        configured: true,
        total: result.services.length,
        services: result.services,
      });
    } catch (error: any) {
      console.error("DHRU Fetch Services Error:", error);
      return res.status(500).json({
        success: false,
        configured: true,
        error: error?.message || "Failed to connect to DHRU server",
        services: [],
      });
    }
  });

  // Sync DHRU / RegionUnlocker services (Admin Action)
  app.post("/api/admin/dhru/sync", requireAdmin, async (req, res) => {
    try {
      const marginPercent = Number(req.body?.marginPercent || 0) || 0;
      const result = await fetchDhruAllServices(marginPercent);

      if (!result.ok) {
        return res.status(400).json({
          success: false,
          configured: result.configured,
          error: result.error,
        });
      }

      if (result.services.length === 0) {
        return res.status(400).json({
          success: false,
          configured: true,
          error: "Remote server returned an empty service list.",
        });
      }

      return res.json({
        success: true,
        configured: true,
        total: result.services.length,
        services: result.services,
      });
    } catch (error: any) {
      console.error("DHRU Sync Error:", error);
      return res.status(500).json({
        success: false,
        configured: true,
        error: error?.message || "Failed to sync services from remote server",
      });
    }
  });

  // =========================================================================
  // Custom Named API Sources (Admin-defined API + Customer Service Group Name)
  // =========================================================================

  app.get("/api/admin/custom-apis", requireAdmin, (_req, res) => {
    const sources = Array.from(customApiSources.values()).map(serializeCustomApiSource);
    res.json({ success: true, sources });
  });

  app.post("/api/admin/custom-apis", requireAdmin, async (req, res) => {
    try {
      const body = req.body || {};
      const requestedCompanyName = String(body.companyName || "").trim().slice(0, 80);
      const requestedGroupName = String(body.serviceGroupName || "").trim().slice(0, 80);

      const apiType: CustomApiType =
        body.apiType === "dhru" || body.apiType === "json"
          ? body.apiType
          : "dhru";

      const requestedId = String(body.sourceId || "")
        .replace(/[^a-zA-Z0-9_-]/g, "")
        .slice(0, 12);
      const existing = requestedId ? customApiSources.get(requestedId) : undefined;

      let nextUrl = String(body.apiUrl || "").trim();
      let nextUser = String(body.username || "").trim();
      let nextKey = String(body.apiKey || "").trim() || (existing?.apiKey || "");

      if (apiType === "dhru" && typeof body.connectionString === "string" && body.connectionString.trim()) {
        const parsed = parseDhruConnectionString(body.connectionString.trim());
        if (!parsed) {
          return res.status(400).json({
            success: false,
            error: "Invalid connection string format. Expected: URL,Username,API_Key",
          });
        }
        nextUrl = parsed.apiUrl;
        nextUser = parsed.username;
        nextKey = parsed.apiKey;
      }

      if (!nextUrl) {
        return res.status(400).json({
          success: false,
          error: "API endpoint URL is required.",
        });
      }

      if (apiType === "dhru" && (!nextUser || !nextKey)) {
        return res.status(400).json({
          success: false,
          error: "Username and API Access Key are required for DHRU Fusion APIs.",
        });
      }

      const urlToValidate = apiType === "dhru" ? normalizeDhruEndpointUrl(nextUrl) : nextUrl;
      await validateExternalHttpUrl(urlToValidate);

      const cleanOrderUrl = String(body.orderUrl || "").trim();
      if (cleanOrderUrl) {
        await validateExternalHttpUrl(cleanOrderUrl);
      }

      let fallbackHostLabel = "Custom API";
      try {
        fallbackHostLabel = new URL(urlToValidate).hostname.replace(/^www\./i, "").slice(0, 80) || "Custom API";
      } catch {
        fallbackHostLabel = "Custom API";
      }
      const companyName =
        requestedCompanyName ||
        existing?.companyName ||
        requestedGroupName ||
        deriveCompanyNameFromUrl(urlToValidate, fallbackHostLabel);
      const serviceGroupName =
        requestedGroupName || existing?.serviceGroupName || requestedCompanyName || fallbackHostLabel;

      const authMode: CustomApiAuthMode =
        body.authMode === "bearer" || body.authMode === "header" || body.authMode === "query"
          ? body.authMode
          : "none";

      const sourceId = existing?.id || requestedId || crypto.randomBytes(5).toString("hex");
      const profitMargin = Math.min(500, Math.max(0, Number(body.profitMargin) || 0));

      const candidateRecord: CustomApiSourceRecord = {
        id: sourceId,
        companyName,
        serviceGroupName,
        apiType,
        apiUrl: nextUrl.replace(/\/+$/, ""),
        username: nextUser,
        apiKey: nextKey,
        authMode,
        authHeaderName: String(body.authHeaderName || (authMode === "query" ? "api_key" : "X-API-Key")).trim(),
        httpMethod: body.httpMethod === "POST" ? "POST" : "GET",
        orderUrl: cleanOrderUrl.replace(/\/+$/, ""),
        profitMargin,
        lastServiceCount: existing?.lastServiceCount || 0,
        createdAt: existing?.createdAt || new Date().toISOString(),
      };

      const fetched = await fetchServicesForCustomApiSource(candidateRecord, profitMargin);
      if (!fetched.ok) {
        return res.status(400).json({
          success: false,
          error: "error" in fetched ? fetched.error : "Failed to connect custom API source.",
        });
      }

      candidateRecord.lastServiceCount = fetched.services.length;
      customApiSources.set(sourceId, candidateRecord);
      saveCustomApiSourcesToDisk();

      return res.json({
        success: true,
        source: serializeCustomApiSource(candidateRecord),
        total: fetched.services.length,
        services: fetched.services,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        error: error?.message || "Failed to connect custom API source.",
      });
    }
  });

  app.get("/api/admin/custom-apis/:id/services", requireAdmin, async (req, res) => {
    try {
      const sourceId = String(req.params.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
      const src = customApiSources.get(sourceId);
      if (!src) {
        return res.status(404).json({
          success: false,
          error: "Custom API source not found on server.",
        });
      }

      const margin = req.query.margin !== undefined ? Math.min(500, Math.max(0, Number(req.query.margin) || 0)) : src.profitMargin;
      const fetched = await fetchServicesForCustomApiSource(src, margin);
      if (!fetched.ok) {
        return res.status(400).json({
          success: false,
          error: "error" in fetched ? fetched.error : "Failed to fetch custom API services.",
        });
      }

      if (src.lastServiceCount !== fetched.services.length) {
        src.lastServiceCount = fetched.services.length;
        saveCustomApiSourcesToDisk();
      }
      return res.json({
        success: true,
        source: serializeCustomApiSource(src),
        total: fetched.services.length,
        services: fetched.services,
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        error: error?.message || "Failed to fetch custom API services.",
      });
    }
  });

  app.patch("/api/admin/custom-apis/:id", requireAdmin, (req, res) => {
    const sourceId = String(req.params.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
    const src = customApiSources.get(sourceId);
    if (!src) {
      return res.status(404).json({ success: false, error: "Custom API source not found." });
    }
    if (req.body?.profitMargin !== undefined) {
      src.profitMargin = Math.min(500, Math.max(0, Number(req.body.profitMargin) || 0));
    }
    if (typeof req.body?.companyName === "string" && req.body.companyName.trim()) {
      src.companyName = req.body.companyName.trim().slice(0, 80);
    }
    if (typeof req.body?.serviceGroupName === "string" && req.body.serviceGroupName.trim()) {
      src.serviceGroupName = req.body.serviceGroupName.trim().slice(0, 80);
    }
    saveCustomApiSourcesToDisk();
    return res.json({ success: true, source: serializeCustomApiSource(src) });
  });

  app.delete("/api/admin/custom-apis/:id", requireAdmin, (req, res) => {
    const sourceId = String(req.params.id || "").replace(/[^a-zA-Z0-9_-]/g, "");
    customApiSources.delete(sourceId);
    saveCustomApiSourcesToDisk();
    return res.json({ success: true });
  });

  // Process GSM Order via Custom Named API or DHRU Fusion API
  app.post("/api/gsm/process", requireAuth, async (req, res) => {
    const { serviceId, apiId, imei, email, provider, customInputs } = req.body || {};

    try {
      const cleanId = String(serviceId || "");
      const providerStr = String(provider || "");
      const sanitizedCustomInputs: { key: string; label: string; value: string }[] = Array.isArray(customInputs)
        ? customInputs
            .slice(0, 12)
            .map((item: any, idx: number) => ({
              key: String(item?.key || `field_${idx + 1}`).trim().slice(0, 48),
              label: String(item?.label || `Field ${idx + 1}`).trim().slice(0, 120),
              value: String(item?.value ?? "").trim().slice(0, 400),
            }))
            .filter((item) => item.key && item.value)
        : [];

      const customFieldsMap: Record<string, string> = {};
      for (const item of sanitizedCustomInputs) {
        customFieldsMap[item.key] = item.value;
      }

      const derivedEmailEntry = sanitizedCustomInputs.find(
        (c) =>
          c.key.toLowerCase().includes("email") ||
          c.key.toLowerCase().includes("mail") ||
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value)
      );
      const effectiveEmail = String(email || derivedEmailEntry?.value || "").trim().slice(0, 254);
      const primaryImeiEntry = sanitizedCustomInputs.find(
        (c) => c.key.toLowerCase().includes("imei") || c.key.toLowerCase().includes("serial") || c.key === "sn"
      );
      const effectivePrimaryInput = String(
        imei || primaryImeiEntry?.value || sanitizedCustomInputs[0]?.value || ""
      )
        .trim()
        .slice(0, 400);

      const customFieldBase64 =
        sanitizedCustomInputs.length > 0
          ? Buffer.from(JSON.stringify(customFieldsMap), "utf8").toString("base64")
          : undefined;

      const customSourceId = providerStr.startsWith("custom_")
        ? providerStr.slice(7)
        : cleanId.startsWith("capi_")
        ? cleanId.split("_")[1] || ""
        : "";

      if (customSourceId && apiId) {
        const customSrc = customApiSources.get(customSourceId);
        if (!customSrc) {
          const msg = `المزود البرمجي (${customSourceId}) غير متصل حالياً على الخادم. يرجى من الأدمن إعادة ربطه وحفظ بياناته في لوحة التحكم -> الواجهات المضافة.`;
          return res.status(400).json({
            success: false,
            code: "CUSTOM_API_NOT_CONFIGURED",
            error: msg,
            message: msg,
          });
        }
        if (customSrc.apiType === "dhru") {
          const dhruAction = cleanId.includes(`_${customSourceId}_s_`)
            ? "placeserverorder"
            : cleanId.includes(`_${customSourceId}_f_`)
            ? "placefileorder"
            : "placeimeiorder";

          const dhruPayloadObj: Record<string, any> = {
            ID: String(apiId),
            IMEI: effectivePrimaryInput,
            QNT: 1,
          };
          if (effectiveEmail) dhruPayloadObj.EMAIL = effectiveEmail;
          if (customFieldBase64) dhruPayloadObj.CUSTOMFIELD = customFieldBase64;

          const paramsPayload = Buffer.from(JSON.stringify(dhruPayloadObj), "utf8").toString("base64");

          const result = await callDhruApi(
            dhruAction,
            { parameters: paramsPayload },
            { apiUrl: customSrc.apiUrl, username: customSrc.username, apiKey: customSrc.apiKey }
          );
          if (!result.ok) {
            return res.status(400).json({ success: false, error: result.error, message: result.error });
          }
          const successEntry = Array.isArray(result.data?.SUCCESS)
            ? result.data.SUCCESS[0]
            : result.data?.SUCCESS || {};
          const orderId = String(
            successEntry?.REFERENCEID ?? successEntry?.ID ?? successEntry?.ORDERID ?? ""
          );
          return res.json({
            success: true,
            status: "processing",
            orderId,
            resultCode: orderId ? `API-${orderId}` : "SUBMITTED",
            message: String(successEntry?.MESSAGE || "Order submitted to custom DHRU API"),
          });
        }

        if (customSrc.apiType === "json") {
          if (!customSrc.orderUrl) {
            const msg = `رابط تنفيذ الطلبات (Order URL) غير محدد لهذا المزود (${customSrc.companyName}).`;
            return res.status(400).json({ success: false, error: msg, message: msg });
          }
          const orderEndpoint = await validateExternalHttpUrl(customSrc.orderUrl);
          const headers: Record<string, string> = { "Content-Type": "application/json" };
          if (customSrc.apiKey) {
            if (customSrc.authMode === "bearer") {
              headers.Authorization = `Bearer ${customSrc.apiKey}`;
            } else if (customSrc.authMode === "header") {
              const headerName =
                (customSrc.authHeaderName || "X-API-Key").replace(/[^a-zA-Z0-9-_]/g, "") || "X-API-Key";
              headers[headerName] = customSrc.apiKey;
            } else if (customSrc.authMode === "query") {
              const queryParam =
                (customSrc.authHeaderName || "api_key").replace(/[^a-zA-Z0-9_.-]/g, "") || "api_key";
              orderEndpoint.searchParams.set(queryParam, customSrc.apiKey);
            }
          }
          const orderRes = await requestExternalJson(orderEndpoint.toString(), {
            method: "POST",
            headers,
            body: JSON.stringify({
              serviceId: String(apiId),
              imei: effectivePrimaryInput,
              email: effectiveEmail,
              customInputs: sanitizedCustomInputs,
              fields: customFieldsMap,
            }),
          });
          if (orderRes.status < 200 || orderRes.status >= 300) {
            const msg = `Custom order API HTTP ${orderRes.status}`;
            return res.status(400).json({
              success: false,
              error: msg,
              message: msg,
            });
          }
          let parsedOrder: any = {};
          try {
            parsedOrder = JSON.parse(orderRes.body || "{}");
          } catch {
            parsedOrder = {};
          }
          const refId = String(parsedOrder?.orderId ?? parsedOrder?.id ?? parsedOrder?.reference ?? "");
          return res.json({
            success: true,
            status: parsedOrder?.code ? "completed" : "processing",
            orderId: refId,
            resultCode: String(parsedOrder?.code || (refId ? `API-${refId}` : "SUBMITTED")),
            message: String(parsedOrder?.message || "Order submitted to custom API"),
          });
        }

        const unsupportedMsg = `نوع المزود (${customSrc.apiType}) لا يدعم التنفيذ التلقائي.`;
        return res.status(400).json({ success: false, error: unsupportedMsg, message: unsupportedMsg });
      }

      const isDhruProvider = provider === "dhru" || cleanId.startsWith("dhru_");

      if (isDhruProvider && apiId) {
        const dhruCfg = getDhruConfig();
        if (!dhruCfg.apiKey || !dhruCfg.username || !dhruCfg.apiUrl) {
          const msg = "خادم DHRU الرئيسي غير مهيأ على الباك اند. يرجى إعداد بيانات DHRU في لوحة التحكم.";
          return res.status(400).json({
            success: false,
            code: "DHRU_NOT_CONFIGURED",
            error: msg,
            message: msg,
          });
        }
        const dhruAction = cleanId.startsWith("dhru_server_")
          ? "placeserverorder"
          : cleanId.startsWith("dhru_file_")
          ? "placefileorder"
          : "placeimeiorder";

        const dhruPayloadObj: Record<string, any> = {
          ID: String(apiId),
          IMEI: effectivePrimaryInput,
          QNT: 1,
        };
        if (effectiveEmail) dhruPayloadObj.EMAIL = effectiveEmail;
        if (customFieldBase64) dhruPayloadObj.CUSTOMFIELD = customFieldBase64;

        const paramsPayload = Buffer.from(JSON.stringify(dhruPayloadObj), "utf8").toString("base64");

        const result = await callDhruApi(dhruAction, { parameters: paramsPayload });
        if (!result.ok) {
          return res.status(400).json({
            success: false,
            error: result.error,
            message: result.error,
          });
        }

        const successEntry = Array.isArray(result.data?.SUCCESS)
          ? result.data.SUCCESS[0]
          : result.data?.SUCCESS || {};
        const orderId = String(
          successEntry?.REFERENCEID ?? successEntry?.ID ?? successEntry?.ORDERID ?? ""
        );
        const successMsg = String(successEntry?.MESSAGE || "Order submitted to remote server successfully");

        return res.json({
          success: true,
          status: "processing",
          orderId,
          resultCode: orderId ? `SRV-${orderId}` : "SUBMITTED",
          message: successMsg,
        });
      }

      // Local / support-team fulfilled service: always enters processing queue for admin fulfillment
      const hasValidCustomInputs = sanitizedCustomInputs.some((c) => c.value.trim().length >= 2);
      if (hasValidCustomInputs || effectivePrimaryInput.length >= 2) {
        const queuedMsg = "تم استلام الطلب وهو تحت المعالجة من قبل فريق الدعم";
        return res.json({
          success: true,
          status: "processing",
          resultCode: queuedMsg,
          message: queuedMsg,
        });
      }

      const invalidMsg = "Required order input details are missing or invalid";
      return res.status(400).json({
        success: false,
        error: invalidMsg,
        message: invalidMsg,
      });
    } catch (error: any) {
      console.error("API Error:", error);
      const errMsg = error?.message || "Provider API Connection Error";
      return res.status(500).json({
        success: false,
        error: errMsg,
        message: errMsg,
      });
    }
  });

  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Ensure unknown /api/* routes always return JSON, never HTML
  app.all("/api/*", (_req, res) => {
    res.status(404).json({ success: false, error: "API route not found" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
