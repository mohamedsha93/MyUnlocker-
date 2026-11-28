import { Capacitor } from '@capacitor/core';

const DEFAULT_REMOTE_API_ORIGIN =
  'https://ais-pre-azvbgq7e7slh5z7fbwgzik-167878997298.europe-west2.run.app';

export function isCapacitorNative(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export function resolveApiUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  const configuredOrigin = String(import.meta.env?.VITE_API_BASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  if (configuredOrigin) {
    return `${configuredOrigin}${path}`;
  }
  if (isCapacitorNative()) {
    return `${DEFAULT_REMOTE_API_ORIGIN}${path}`;
  }
  return path;
}
