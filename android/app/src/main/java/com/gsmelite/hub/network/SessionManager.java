package com.gsmelite.hub.network;

import android.content.Context;
import android.content.SharedPreferences;

public class SessionManager {
    private static final String PREF_NAME = "gsm_elite_session";
    private static final String KEY_UID = "uid";
    private static final String KEY_EMAIL = "email";
    private static final String KEY_ID_TOKEN = "id_token";
    private static final String KEY_REFRESH_TOKEN = "refresh_token";
    private static final String KEY_EXPIRES_AT = "expires_at";

    private final SharedPreferences prefs;

    public SessionManager(Context context) {
        this.prefs = context.getApplicationContext().getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE);
    }

    public void saveSession(String uid, String email, String idToken, String refreshToken, long expiresInSeconds) {
        long expiresAt = System.currentTimeMillis() + Math.max(60, expiresInSeconds - 60) * 1000L;
        prefs.edit()
                .putString(KEY_UID, uid)
                .putString(KEY_EMAIL, email)
                .putString(KEY_ID_TOKEN, idToken)
                .putString(KEY_REFRESH_TOKEN, refreshToken)
                .putLong(KEY_EXPIRES_AT, expiresAt)
                .apply();
    }

    public boolean hasSession() {
        return !getUid().isEmpty() && !getRefreshToken().isEmpty();
    }

    public boolean isTokenExpired() {
        return System.currentTimeMillis() >= prefs.getLong(KEY_EXPIRES_AT, 0L);
    }

    public String getUid() {
        return prefs.getString(KEY_UID, "");
    }

    public String getEmail() {
        return prefs.getString(KEY_EMAIL, "");
    }

    public String getIdToken() {
        return prefs.getString(KEY_ID_TOKEN, "");
    }

    public String getRefreshToken() {
        return prefs.getString(KEY_REFRESH_TOKEN, "");
    }

    public void clear() {
        prefs.edit().clear().apply();
    }
}
