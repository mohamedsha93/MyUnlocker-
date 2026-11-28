package com.gsmelite.hub;

import android.animation.AnimatorSet;
import android.animation.ObjectAnimator;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.view.animation.OvershootInterpolator;

import androidx.appcompat.app.AppCompatActivity;

import com.gsmelite.hub.network.FirebaseApiClient;
import com.gsmelite.hub.network.SessionManager;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class SplashActivity extends AppCompatActivity {

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private volatile boolean resolvedSession = false;
    private volatile boolean targetMain = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_splash);

        View logoContainer = findViewById(R.id.splashLogoContainer);
        View brandText = findViewById(R.id.tvSplashBrand);
        View badgeText = findViewById(R.id.tvSplashBadge);
        View taglineText = findViewById(R.id.tvSplashTagline);

        logoContainer.setScaleX(0.65f);
        logoContainer.setScaleY(0.65f);
        logoContainer.setAlpha(0f);
        brandText.setAlpha(0f);
        brandText.setTranslationY(28f);
        badgeText.setAlpha(0f);
        taglineText.setAlpha(0f);

        AnimatorSet set = new AnimatorSet();
        set.playTogether(
                ObjectAnimator.ofFloat(logoContainer, View.SCALE_X, 0.65f, 1f),
                ObjectAnimator.ofFloat(logoContainer, View.SCALE_Y, 0.65f, 1f),
                ObjectAnimator.ofFloat(logoContainer, View.ALPHA, 0f, 1f),
                ObjectAnimator.ofFloat(brandText, View.ALPHA, 0f, 1f),
                ObjectAnimator.ofFloat(brandText, View.TRANSLATION_Y, 28f, 0f),
                ObjectAnimator.ofFloat(badgeText, View.ALPHA, 0f, 1f),
                ObjectAnimator.ofFloat(taglineText, View.ALPHA, 0f, 1f)
        );
        set.setDuration(900);
        set.setInterpolator(new OvershootInterpolator(1.1f));
        set.start();

        checkSessionInBackground();

        mainHandler.postDelayed(this::navigateNext, 1900);
    }

    private void checkSessionInBackground() {
        SessionManager session = new SessionManager(this);
        if (!session.hasSession()) {
            targetMain = false;
            resolvedSession = true;
            return;
        }
        executor.execute(() -> {
            try {
                if (session.isTokenExpired()) {
                    FirebaseApiClient.AuthResponse refreshed =
                            FirebaseApiClient.refreshSessionToken(session.getRefreshToken());
                    session.saveSession(
                            refreshed.uid.isEmpty() ? session.getUid() : refreshed.uid,
                            session.getEmail(),
                            refreshed.idToken,
                            refreshed.refreshToken,
                            refreshed.expiresIn
                    );
                }
                boolean verified = FirebaseApiClient.checkEmailVerified(session.getIdToken());
                targetMain = verified;
            } catch (Exception e) {
                session.clear();
                targetMain = false;
            } finally {
                resolvedSession = true;
            }
        });
    }

    private void navigateNext() {
        if (isFinishing() || isDestroyed()) return;
        if (!resolvedSession) {
            mainHandler.postDelayed(this::navigateNext, 180);
            return;
        }
        Intent intent = new Intent(this, targetMain ? MainActivity.class : AuthActivity.class);
        startActivity(intent);
        overridePendingTransition(android.R.anim.fade_in, android.R.anim.fade_out);
        finish();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        executor.shutdownNow();
    }
}
