package com.gsmelite.hub.network;

import com.gsmelite.hub.BuildConfig;
import com.gsmelite.hub.model.DepositRecord;
import com.gsmelite.hub.model.GsmOrder;
import com.gsmelite.hub.model.GsmService;
import com.gsmelite.hub.model.ServiceField;
import com.gsmelite.hub.model.UserProfile;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

public class FirebaseApiClient {

    public static class AuthResponse {
        public String uid = "";
        public String email = "";
        public String idToken = "";
        public String refreshToken = "";
        public long expiresIn = 3600;
        public boolean emailVerified = false;
        public String displayName = "";
    }

    private static String firestoreRoot() {
        return "https://firestore.googleapis.com/v1/projects/"
                + BuildConfig.FIREBASE_PROJECT_ID
                + "/databases/"
                + BuildConfig.FIRESTORE_DB_ID;
    }

    private static String documentPath(String collection, String docId) {
        return "projects/" + BuildConfig.FIREBASE_PROJECT_ID
                + "/databases/" + BuildConfig.FIRESTORE_DB_ID
                + "/documents/" + collection + "/" + docId;
    }

    private static String generateSafeId(String prefix) {
        String raw = UUID.randomUUID().toString().replace("-", "");
        return prefix + "_" + System.currentTimeMillis() + "_" + raw.substring(0, 8);
    }

    private static String readStream(InputStream stream) throws Exception {
        if (stream == null) return "";
        StringBuilder sb = new StringBuilder();
        try (BufferedReader br = new BufferedReader(new InputStreamReader(stream, StandardCharsets.UTF_8))) {
            String line;
            while ((line = br.readLine()) != null) {
                sb.append(line);
            }
        }
        return sb.toString();
    }

    private static JSONObject requestJson(
            String urlStr,
            String method,
            String body,
            String bearerToken,
            String methodOverride
    ) throws Exception {
        URL url = new URL(urlStr);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setConnectTimeout(15000);
        conn.setReadTimeout(20000);
        conn.setRequestMethod(method);
        conn.setRequestProperty("Content-Type", "application/json; charset=UTF-8");
        conn.setRequestProperty("Accept", "application/json");
        if (bearerToken != null && !bearerToken.isEmpty()) {
            conn.setRequestProperty("Authorization", "Bearer " + bearerToken);
        }
        if (methodOverride != null && !methodOverride.isEmpty()) {
            conn.setRequestProperty("X-HTTP-Method-Override", methodOverride);
        }
        if (body != null) {
            conn.setDoOutput(true);
            try (OutputStream os = conn.getOutputStream()) {
                os.write(body.getBytes(StandardCharsets.UTF_8));
            }
        }
        int code = conn.getResponseCode();
        String resp = readStream(code >= 200 && code < 300 ? conn.getInputStream() : conn.getErrorStream());
        String trimmed = resp != null ? resp.trim() : "";
        if (trimmed.startsWith("<")) {
            if (trimmed.contains("Cookie check") || urlStr.contains(".run.app")) {
                throw new Exception("تعذر الاتصال بخادم الطلبات: رابط الـ API الحالي محمي ببوابة تحقق المتصفح (Cookie check) في بيئة المعاينة ولا يقبل طلبات التطبيق مباشرة. يرجى ربط التطبيق بخادم منشور برابط عام أو تنفيذ الطلب عبر الموقع.");
            }
            throw new Exception("استجاب الخادم بصفحة HTML غير صالحة بدلاً من JSON (HTTP " + code + ")");
        }
        JSONObject json;
        try {
            json = trimmed.startsWith("{") ? new JSONObject(trimmed) : new JSONObject().put("raw", trimmed);
        } catch (Exception e) {
            json = new JSONObject().put("raw", trimmed);
        }
        if (code < 200 || code >= 300) {
            String msg = extractErrorMessage(json, "HTTP " + code);
            throw new Exception(msg);
        }
        return json;
    }

    private static JSONArray requestJsonArray(
            String urlStr,
            String method,
            String body,
            String bearerToken
    ) throws Exception {
        URL url = new URL(urlStr);
        HttpURLConnection conn = (HttpURLConnection) url.openConnection();
        conn.setConnectTimeout(15000);
        conn.setReadTimeout(20000);
        conn.setRequestMethod(method);
        conn.setRequestProperty("Content-Type", "application/json; charset=UTF-8");
        conn.setRequestProperty("Accept", "application/json");
        if (bearerToken != null && !bearerToken.isEmpty()) {
            conn.setRequestProperty("Authorization", "Bearer " + bearerToken);
        }
        if (body != null) {
            conn.setDoOutput(true);
            try (OutputStream os = conn.getOutputStream()) {
                os.write(body.getBytes(StandardCharsets.UTF_8));
            }
        }
        int code = conn.getResponseCode();
        String resp = readStream(code >= 200 && code < 300 ? conn.getInputStream() : conn.getErrorStream());
        if (code < 200 || code >= 300) {
            JSONObject errObj = resp.trim().startsWith("{") ? new JSONObject(resp) : new JSONObject();
            throw new Exception(extractErrorMessage(errObj, "HTTP " + code));
        }
        return resp.trim().startsWith("[") ? new JSONArray(resp) : new JSONArray();
    }

    private static String extractErrorMessage(JSONObject json, String fallback) {
        try {
            String msgField = json.optString("message", "");
            if (!msgField.isEmpty()) return mapFirebaseError(msgField);
            if (json.has("error")) {
                Object err = json.get("error");
                if (err instanceof JSONObject) {
                    String m = ((JSONObject) err).optString("message", "");
                    if (!m.isEmpty()) return mapFirebaseError(m);
                } else if (err instanceof String) {
                    String s = ((String) err).trim();
                    if (!s.isEmpty()) return mapFirebaseError(s);
                }
            }
        } catch (Exception ignored) {
        }
        return fallback;
    }

    private static String mapFirebaseError(String code) {
        if (code.contains("EMAIL_NOT_FOUND") || code.contains("INVALID_PASSWORD") || code.contains("INVALID_LOGIN_CREDENTIALS")) {
            return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
        }
        if (code.contains("EMAIL_EXISTS")) {
            return "هذا البريد الإلكتروني مسجل مسبقاً.";
        }
        if (code.contains("WEAK_PASSWORD")) {
            return "كلمة المرور ضعيفة جداً (يجب أن تكون 6 أحرف على الأقل).";
        }
        if (code.contains("INVALID_EMAIL")) {
            return "صيغة البريد الإلكتروني غير صحيحة.";
        }
        if (code.contains("TOO_MANY_ATTEMPTS")) {
            return "محاولات كثيرة متتالية. يرجى المحاولة لاحقاً.";
        }
        if (code.contains("PERMISSION_DENIED")) {
            return "صلاحيات الحساب غير كافية لهذه العملية.";
        }
        return code;
    }

    // ==================== AUTH REST APIS ====================

    public static AuthResponse signInWithEmail(String email, String password) throws Exception {
        String url = "https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=" + BuildConfig.FIREBASE_API_KEY;
        JSONObject payload = new JSONObject()
                .put("email", email.trim())
                .put("password", password)
                .put("returnSecureToken", true);
        JSONObject res = requestJson(url, "POST", payload.toString(), null, null);

        AuthResponse auth = new AuthResponse();
        auth.uid = res.optString("localId", "");
        auth.email = res.optString("email", email.trim());
        auth.idToken = res.optString("idToken", "");
        auth.refreshToken = res.optString("refreshToken", "");
        auth.expiresIn = Long.parseLong(res.optString("expiresIn", "3600"));
        auth.displayName = res.optString("displayName", "");
        auth.emailVerified = checkEmailVerified(auth.idToken);
        return auth;
    }

    public static AuthResponse registerWithEmail(
            String email,
            String password,
            String firstName,
            String lastName,
            String phone
    ) throws Exception {
        String url = "https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + BuildConfig.FIREBASE_API_KEY;
        JSONObject payload = new JSONObject()
                .put("email", email.trim())
                .put("password", password)
                .put("returnSecureToken", true);
        JSONObject res = requestJson(url, "POST", payload.toString(), null, null);

        AuthResponse auth = new AuthResponse();
        auth.uid = res.optString("localId", "");
        auth.email = res.optString("email", email.trim());
        auth.idToken = res.optString("idToken", "");
        auth.refreshToken = res.optString("refreshToken", "");
        auth.expiresIn = Long.parseLong(res.optString("expiresIn", "3600"));
        String fullName = (firstName + " " + lastName).trim();
        if (fullName.isEmpty()) fullName = "User";
        auth.displayName = fullName;

        // Update Auth displayName
        try {
            String updUrl = "https://identitytoolkit.googleapis.com/v1/accounts:update?key=" + BuildConfig.FIREBASE_API_KEY;
            JSONObject upd = new JSONObject()
                    .put("idToken", auth.idToken)
                    .put("displayName", fullName)
                    .put("returnSecureToken", false);
            requestJson(updUrl, "POST", upd.toString(), null, null);
        } catch (Exception ignored) {
        }

        // Create user profile document in Firestore matching firestore.rules
        createUserDoc(auth.uid, auth.email, firstName, lastName, phone, fullName, auth.idToken);

        // Send email verification link
        try {
            resendVerificationEmail(auth.idToken);
        } catch (Exception ignored) {
        }
        return auth;
    }

    public static boolean checkEmailVerified(String idToken) throws Exception {
        String url = "https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=" + BuildConfig.FIREBASE_API_KEY;
        JSONObject payload = new JSONObject().put("idToken", idToken);
        JSONObject res = requestJson(url, "POST", payload.toString(), null, null);
        JSONArray users = res.optJSONArray("users");
        if (users != null && users.length() > 0) {
            return users.getJSONObject(0).optBoolean("emailVerified", false);
        }
        return false;
    }

    public static void resendVerificationEmail(String idToken) throws Exception {
        String url = "https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + BuildConfig.FIREBASE_API_KEY;
        JSONObject payload = new JSONObject()
                .put("requestType", "VERIFY_EMAIL")
                .put("idToken", idToken);
        requestJson(url, "POST", payload.toString(), null, null);
    }

    public static void sendPasswordReset(String email) throws Exception {
        String url = "https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key=" + BuildConfig.FIREBASE_API_KEY;
        JSONObject payload = new JSONObject()
                .put("requestType", "PASSWORD_RESET")
                .put("email", email.trim());
        requestJson(url, "POST", payload.toString(), null, null);
    }

    public static AuthResponse refreshSessionToken(String refreshToken) throws Exception {
        String url = "https://securetoken.googleapis.com/v1/token?key=" + BuildConfig.FIREBASE_API_KEY;
        URL u = new URL(url);
        HttpURLConnection conn = (HttpURLConnection) u.openConnection();
        conn.setConnectTimeout(15000);
        conn.setReadTimeout(15000);
        conn.setRequestMethod("POST");
        conn.setRequestProperty("Content-Type", "application/x-www-form-urlencoded");
        conn.setDoOutput(true);
        String form = "grant_type=refresh_token&refresh_token=" + URLEncoder.encode(refreshToken, "UTF-8");
        try (OutputStream os = conn.getOutputStream()) {
            os.write(form.getBytes(StandardCharsets.UTF_8));
        }
        int code = conn.getResponseCode();
        String resp = readStream(code >= 200 && code < 300 ? conn.getInputStream() : conn.getErrorStream());
        if (code < 200 || code >= 300) {
            throw new Exception("Session expired");
        }
        JSONObject json = new JSONObject(resp);
        AuthResponse auth = new AuthResponse();
        auth.uid = json.optString("user_id", "");
        auth.idToken = json.optString("id_token", "");
        auth.refreshToken = json.optString("refresh_token", refreshToken);
        auth.expiresIn = Long.parseLong(json.optString("expires_in", "3600"));
        return auth;
    }

    // ==================== FIRESTORE VALUE HELPERS ====================

    private static JSONObject strVal(String v) throws Exception {
        return new JSONObject().put("stringValue", v == null ? "" : v);
    }

    private static JSONObject numVal(double v) throws Exception {
        return new JSONObject().put("doubleValue", v);
    }

    private static String getStr(JSONObject fields, String key, String def) {
        if (fields == null || !fields.has(key)) return def;
        JSONObject f = fields.optJSONObject(key);
        if (f == null) return def;
        if (f.has("stringValue")) return f.optString("stringValue", def);
        return def;
    }

    private static double getNum(JSONObject fields, String key, double def) {
        if (fields == null || !fields.has(key)) return def;
        JSONObject f = fields.optJSONObject(key);
        if (f == null) return def;
        if (f.has("doubleValue")) return f.optDouble("doubleValue", def);
        if (f.has("integerValue")) {
            try {
                return Double.parseDouble(f.optString("integerValue", "0"));
            } catch (Exception e) {
                return def;
            }
        }
        return def;
    }

    private static String getTimestamp(JSONObject fields, String key) {
        if (fields == null || !fields.has(key)) return "";
        JSONObject f = fields.optJSONObject(key);
        if (f == null) return "";
        String ts = f.optString("timestampValue", "");
        if (ts.length() >= 16) {
            return ts.substring(0, 16).replace("T", " ");
        }
        return ts;
    }

    private static String docIdFromName(String fullName) {
        if (fullName == null) return "";
        int idx = fullName.lastIndexOf('/');
        return idx >= 0 ? fullName.substring(idx + 1) : fullName;
    }

    // ==================== FIRESTORE DOMAIN OPERATIONS ====================

    private static String trunc(String s, int max) {
        if (s == null) return "";
        String t = s.trim();
        return t.length() <= max ? t : t.substring(0, max);
    }

    private static void createUserDoc(
            String uid,
            String email,
            String firstName,
            String lastName,
            String phone,
            String displayName,
            String idToken
    ) throws Exception {
        JSONObject fields = new JSONObject()
                .put("uid", strVal(trunc(uid, 128)))
                .put("email", strVal(trunc(email, 254)))
                .put("displayName", strVal(trunc(displayName, 120)))
                .put("firstName", strVal(trunc(firstName, 80)))
                .put("lastName", strVal(trunc(lastName, 80)))
                .put("phoneNumber", strVal(trunc(phone, 40)))
                .put("role", strVal("user"))
                .put("credits", numVal(0));

        JSONObject docObj = new JSONObject()
                .put("name", documentPath("users", uid))
                .put("fields", fields);

        JSONArray updateTransforms = new JSONArray().put(
                new JSONObject().put("fieldPath", "createdAt").put("setToServerValue", "REQUEST_TIME")
        );

        JSONArray writes = new JSONArray().put(
                new JSONObject()
                        .put("update", docObj)
                        .put("updateTransforms", updateTransforms)
        );

        requestJson(firestoreRoot() + "/documents:commit", "POST", new JSONObject().put("writes", writes).toString(), idToken, null);
    }

    public static UserProfile fetchOrCreateUserProfile(String uid, String fallbackEmail, String idToken) throws Exception {
        String url = firestoreRoot() + "/documents/users/" + URLEncoder.encode(uid, "UTF-8");
        try {
            JSONObject doc = requestJson(url, "GET", null, idToken, null);
            JSONObject f = doc.optJSONObject("fields");
            UserProfile p = new UserProfile();
            p.uid = uid;
            p.email = getStr(f, "email", fallbackEmail);
            p.displayName = getStr(f, "displayName", "User");
            p.firstName = getStr(f, "firstName", "");
            p.lastName = getStr(f, "lastName", "");
            p.phoneNumber = getStr(f, "phoneNumber", "");
            p.role = getStr(f, "role", "user");
            p.credits = getNum(f, "credits", 0.0);
            return p;
        } catch (Exception e) {
            createUserDoc(uid, fallbackEmail, "", "", "", "User", idToken);
            UserProfile p = new UserProfile();
            p.uid = uid;
            p.email = fallbackEmail;
            p.displayName = "User";
            p.role = "user";
            p.credits = 0.0;
            return p;
        }
    }

    public static List<GsmService> fetchActiveServices(String idToken) throws Exception {
        String url = firestoreRoot() + "/documents:runQuery";
        JSONObject query = new JSONObject().put("structuredQuery", new JSONObject()
                .put("from", new JSONArray().put(new JSONObject().put("collectionId", "services")))
                .put("limit", 500));

        JSONArray rows = requestJsonArray(url, "POST", query.toString(), idToken);
        List<GsmService> list = new ArrayList<>();

        for (int i = 0; i < rows.length(); i++) {
            JSONObject row = rows.optJSONObject(i);
            if (row == null) continue;
            JSONObject doc = row.optJSONObject("document");
            if (doc == null) continue;
            JSONObject f = doc.optJSONObject("fields");
            if (f == null) continue;
            String status = getStr(f, "status", "active");
            if (!"active".equalsIgnoreCase(status)) continue;

            GsmService s = new GsmService();
            s.id = docIdFromName(doc.optString("name", ""));
            s.apiId = getStr(f, "apiId", "");
            s.name = getStr(f, "name", "Unnamed Service");
            s.description = getStr(f, "description", "");
            s.price = getNum(f, "price", 0.0);
            s.category = getStr(f, "category", "IMEI");
            s.groupName = getStr(f, "groupName", "");
            s.deliveryTime = getStr(f, "deliveryTime", "1-24 Hours");
            s.provider = getStr(f, "provider", "manual");
            s.status = status;

            // Parse customFields array if present
            JSONObject cfWrap = f.optJSONObject("customFields");
            if (cfWrap != null && cfWrap.has("arrayValue")) {
                JSONArray vals = cfWrap.getJSONObject("arrayValue").optJSONArray("values");
                if (vals != null) {
                    for (int j = 0; j < vals.length(); j++) {
                        JSONObject item = vals.getJSONObject(j).optJSONObject("mapValue");
                        if (item == null) continue;
                        JSONObject mf = item.optJSONObject("fields");
                        if (mf == null) continue;
                        String key = getStr(mf, "key", "");
                        String label = getStr(mf, "label", "");
                        String type = getStr(mf, "type", "text");
                        String placeholder = getStr(mf, "placeholder", "");
                        boolean required = true;
                        if (mf.has("required") && mf.getJSONObject("required").has("booleanValue")) {
                            required = mf.getJSONObject("required").optBoolean("booleanValue", true);
                        }
                        if (!key.isEmpty() && !label.isEmpty()) {
                            s.customFields.add(new ServiceField(key, label, type, placeholder, required));
                        }
                    }
                }
            }
            list.add(s);
        }
        return list;
    }

    public static List<GsmOrder> fetchUserOrders(String uid, String idToken) throws Exception {
        String url = firestoreRoot() + "/documents:runQuery";
        JSONObject query = new JSONObject().put("structuredQuery", new JSONObject()
                .put("from", new JSONArray().put(new JSONObject().put("collectionId", "orders")))
                .put("where", new JSONObject().put("fieldFilter", new JSONObject()
                        .put("field", new JSONObject().put("fieldPath", "userId"))
                        .put("op", "EQUAL")
                        .put("value", strVal(uid))))
                .put("limit", 100));

        JSONArray rows = requestJsonArray(url, "POST", query.toString(), idToken);
        List<GsmOrder> list = new ArrayList<>();
        for (int i = 0; i < rows.length(); i++) {
            JSONObject row = rows.getJSONObject(i);
            JSONObject doc = row.optJSONObject("document");
            if (doc == null) continue;
            JSONObject f = doc.optJSONObject("fields");
            if (f == null) continue;

            GsmOrder o = new GsmOrder();
            o.id = docIdFromName(doc.optString("name", ""));
            o.serviceId = getStr(f, "serviceId", "");
            o.serviceName = getStr(f, "serviceName", o.serviceId);
            o.imei = getStr(f, "imei", "");
            o.status = getStr(f, "status", "pending");
            o.cost = getNum(f, "cost", 0.0);
            o.result = getStr(f, "result", "");
            o.createdAt = getTimestamp(f, "createdAt");
            list.add(o);
        }
        Collections.sort(list, (a, b) -> b.createdAt.compareTo(a.createdAt));
        return list;
    }

    public static List<DepositRecord> fetchUserDeposits(String uid, String idToken) throws Exception {
        String url = firestoreRoot() + "/documents:runQuery";
        JSONObject query = new JSONObject().put("structuredQuery", new JSONObject()
                .put("from", new JSONArray().put(new JSONObject().put("collectionId", "deposits")))
                .put("where", new JSONObject().put("fieldFilter", new JSONObject()
                        .put("field", new JSONObject().put("fieldPath", "userId"))
                        .put("op", "EQUAL")
                        .put("value", strVal(uid))))
                .put("limit", 100));

        JSONArray rows = requestJsonArray(url, "POST", query.toString(), idToken);
        List<DepositRecord> list = new ArrayList<>();
        for (int i = 0; i < rows.length(); i++) {
            JSONObject row = rows.getJSONObject(i);
            JSONObject doc = row.optJSONObject("document");
            if (doc == null) continue;
            JSONObject f = doc.optJSONObject("fields");
            if (f == null) continue;

            DepositRecord d = new DepositRecord();
            d.id = docIdFromName(doc.optString("name", ""));
            d.amount = getNum(f, "amount", 0.0);
            d.method = getStr(f, "method", "crypto");
            d.paymentDetails = getStr(f, "paymentDetails", "");
            d.status = getStr(f, "status", "pending");
            d.createdAt = getTimestamp(f, "createdAt");
            list.add(d);
        }
        Collections.sort(list, (a, b) -> b.createdAt.compareTo(a.createdAt));
        return list;
    }

    public static void createDepositRequest(
            String uid,
            String email,
            double amount,
            String method,
            String paymentDetails,
            String idToken
    ) throws Exception {
        String depId = generateSafeId("dep");
        JSONObject fields = new JSONObject()
                .put("userId", strVal(uid))
                .put("userEmail", strVal(email))
                .put("amount", numVal(amount))
                .put("method", strVal(method))
                .put("status", strVal("pending"));
        if (paymentDetails != null && !paymentDetails.trim().isEmpty()) {
            fields.put("paymentDetails", strVal(trunc(paymentDetails, 1000)));
        }

        JSONObject docObj = new JSONObject()
                .put("name", documentPath("deposits", depId))
                .put("fields", fields);

        JSONArray updateTransforms = new JSONArray().put(
                new JSONObject().put("fieldPath", "createdAt").put("setToServerValue", "REQUEST_TIME")
        );

        JSONArray writes = new JSONArray().put(
                new JSONObject()
                        .put("update", docObj)
                        .put("updateTransforms", updateTransforms)
        );

        requestJson(firestoreRoot() + "/documents:commit", "POST", new JSONObject().put("writes", writes).toString(), idToken, null);
    }

    public static String placeOrder(
            UserProfile profile,
            GsmService service,
            String summaryIdentifier,
            List<Map<String, String>> customInputs,
            String idToken
    ) throws Exception {
        double nextCredits = Math.max(0.0, Math.round((profile.credits - service.price) * 100.0) / 100.0);

        // 1. Deduct credits safely via PATCH updateMask
        String userPatchUrl = firestoreRoot() + "/documents/users/" + URLEncoder.encode(profile.uid, "UTF-8")
                + "?updateMask.fieldPaths=credits";
        JSONObject userPatchBody = new JSONObject().put("fields", new JSONObject().put("credits", numVal(nextCredits)));
        requestJson(userPatchUrl, "POST", userPatchBody.toString(), idToken, "PATCH");

        // 2. Create order + deduction transaction via :commit with REQUEST_TIME
        String orderId = generateSafeId("ord");
        String txId = generateSafeId("tx");

        JSONObject orderFields = new JSONObject()
                .put("userId", strVal(trunc(profile.uid, 128)))
                .put("userEmail", strVal(trunc(profile.email, 254)))
                .put("serviceId", strVal(trunc(service.id, 128)))
                .put("serviceName", strVal(trunc(service.name, 295)))
                .put("imei", strVal(trunc(summaryIdentifier, 395)))
                .put("status", strVal("pending"))
                .put("cost", numVal(service.price));

        if (customInputs != null && !customInputs.isEmpty()) {
            JSONArray ciValues = new JSONArray();
            int count = 0;
            for (Map<String, String> item : customInputs) {
                if (count >= 12) break;
                JSONObject mf = new JSONObject()
                        .put("key", strVal(trunc(item.get("key"), 48)))
                        .put("label", strVal(trunc(item.get("label"), 120)))
                        .put("value", strVal(trunc(item.get("value"), 400)));
                ciValues.put(new JSONObject().put("mapValue", new JSONObject().put("fields", mf)));
                count++;
            }
            orderFields.put("customInputs", new JSONObject().put("arrayValue", new JSONObject().put("values", ciValues)));
        }

        JSONObject txFields = new JSONObject()
                .put("userId", strVal(trunc(profile.uid, 128)))
                .put("amount", numVal(service.price))
                .put("type", strVal("deduction"))
                .put("description", strVal(trunc("Android Order: " + service.name + " (" + summaryIdentifier + ")", 490)));

        JSONArray createdAtTransform = new JSONArray().put(
                new JSONObject().put("fieldPath", "createdAt").put("setToServerValue", "REQUEST_TIME")
        );

        JSONArray writes = new JSONArray()
                .put(new JSONObject()
                        .put("update", new JSONObject()
                                .put("name", documentPath("orders", orderId))
                                .put("fields", orderFields))
                        .put("updateTransforms", createdAtTransform))
                .put(new JSONObject()
                        .put("update", new JSONObject()
                                .put("name", documentPath("transactions", txId))
                                .put("fields", txFields))
                        .put("updateTransforms", createdAtTransform));

        requestJson(firestoreRoot() + "/documents:commit", "POST", new JSONObject().put("writes", writes).toString(), idToken, null);

        // 3. Local support-team services enter processing directly; external API services go through /api/gsm/process
        String nextStatus = "processing";
        String resultMsg = "تم استلام الطلب وهو تحت المعالجة من قبل فريق الدعم";
        boolean isExternalApi = (service.provider != null && (service.provider.startsWith("custom_") || "dhru".equalsIgnoreCase(service.provider)))
                || (service.id != null && (service.id.startsWith("capi_") || service.id.startsWith("dhru_")))
                || (service.apiId != null && !service.apiId.trim().isEmpty() && !"manual".equalsIgnoreCase(service.provider));

        if (isExternalApi) {
            try {
                JSONArray ciJson = new JSONArray();
                String detectedEmail = profile.email;
                if (customInputs != null) {
                    for (Map<String, String> item : customInputs) {
                        String k = item.get("key");
                        String v = item.get("value");
                        ciJson.put(new JSONObject().put("key", k).put("label", item.get("label")).put("value", v));
                        if (k != null && (k.toLowerCase(Locale.ROOT).contains("email") || (v != null && v.contains("@")))) {
                            detectedEmail = v;
                        }
                    }
                }
                JSONObject apiBody = new JSONObject()
                        .put("serviceId", service.id)
                        .put("apiId", service.apiId)
                        .put("provider", service.provider)
                        .put("imei", summaryIdentifier)
                        .put("email", detectedEmail)
                        .put("customInputs", ciJson);

                String baseUrl = BuildConfig.API_BASE_URL.replaceAll("/+$", "");
                JSONObject apiRes = requestJson(baseUrl + "/api/gsm/process", "POST", apiBody.toString(), idToken, null);
                boolean success = apiRes.optBoolean("success", false);
                if (success) {
                    nextStatus = "processing".equalsIgnoreCase(apiRes.optString("status", "")) ? "processing" : "completed";
                    resultMsg = apiRes.optString("resultCode", apiRes.optString("message", "SUBMITTED"));
                } else {
                    nextStatus = "failed";
                    resultMsg = extractErrorMessage(apiRes, "تعذر معالجة الطلب من الخادم");
                }
            } catch (Exception apiErr) {
                nextStatus = "failed";
                resultMsg = apiErr.getMessage() != null ? apiErr.getMessage() : "API error";
            }
        }

        // 4. Auto-refund deducted credits if order failed
        if ("failed".equals(nextStatus) && service.price > 0) {
            try {
                double restoredCredits = Math.max(0.0, Math.round(profile.credits * 100.0) / 100.0);
                JSONObject refundPatchBody = new JSONObject().put("fields", new JSONObject().put("credits", numVal(restoredCredits)));
                requestJson(userPatchUrl, "POST", refundPatchBody.toString(), idToken, "PATCH");

                String refundTxId = generateSafeId("rfd");
                JSONObject refundTxFields = new JSONObject()
                        .put("userId", strVal(trunc(profile.uid, 128)))
                        .put("amount", numVal(service.price))
                        .put("type", strVal("deposit"))
                        .put("description", strVal(trunc("استرداد تلقائي للرصيد: " + service.name, 490)));
                JSONArray refundWrites = new JSONArray().put(new JSONObject()
                        .put("update", new JSONObject()
                                .put("name", documentPath("transactions", refundTxId))
                                .put("fields", refundTxFields))
                        .put("updateTransforms", createdAtTransform));
                requestJson(firestoreRoot() + "/documents:commit", "POST", new JSONObject().put("writes", refundWrites).toString(), idToken, null);
            } catch (Exception ignored) {
            }
        }

        // 5. Update order status & result
        String orderPatchUrl = firestoreRoot() + "/documents/orders/" + URLEncoder.encode(orderId, "UTF-8")
                + "?updateMask.fieldPaths=status&updateMask.fieldPaths=result";
        JSONObject orderPatchBody = new JSONObject().put("fields", new JSONObject()
                .put("status", strVal(nextStatus))
                .put("result", strVal(trunc(resultMsg, 1950))));
        requestJson(orderPatchUrl, "POST", orderPatchBody.toString(), idToken, "PATCH");

        return nextStatus + ": " + resultMsg;
    }
}
