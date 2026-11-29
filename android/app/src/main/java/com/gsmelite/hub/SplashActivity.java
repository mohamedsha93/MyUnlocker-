package com.gsmelite.hub;

import android.animation.AnimatorSet;
import android.animation.ObjectAnimator;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.SpannableString;
import android.text.Spanned;
import android.text.style.ForegroundColorSpan;
import android.view.View;
import android.view.animation.OvershootInterpolator;
import android.widget.Button;
import android.widget.ProgressBar;
import android.widget.TextView;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;

import com.gsmelite.hub.network.FirebaseApiClient;
import com.gsmelite.hub.network.SessionManager;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class SplashActivity extends AppCompatActivity {

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private volatile boolean resolvedSession = false;
    private volatile boolean targetMain = false;
    private volatile boolean navigated = false;
    private ProgressBar splashProgress;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_splash);

        View logoContainer = findViewById(R.id.splashLogoContainer);
        TextView brandText = findViewById(R.id.tvSplashBrand);
        View badgeText = findViewById(R.id.tvSplashBadge);
        View taglineText = findViewById(R.id.tvSplashTagline);
        Button btnGetStarted = findViewById(R.id.btnGetStarted);
        splashProgress = findViewById(R.id.splashProgress);

        // Two-tone headline matching reference center screen: white + mint accent
        String fullHeadline = "حلول الهاتف وفتح\nالشفرات الذكية";
        SpannableString ss = new SpannableString(fullHeadline);
        int accentStart = fullHeadline.indexOf("الشفرات");
        if (accentStart >= 0) {
            ss.setSpan(
                    new ForegroundColorSpan(ContextCompat.getColor(this, R.color.brand_mint)),
                    accentStart,
                    accentStart + "الشفرات".length(),
                    Spanned.SPAN_EXCLUSIVE_EXCLUSIVE
            );
        }
        brandText.setText(ss);

        logoContainer.setScaleX(0.75f);
        logoContainer.setScaleY(0.75f);
        logoContainer.setAlpha(0f);
        brandText.setAlpha(0f);
        brandText.setTranslationY(24f);
        badgeText.setAlpha(0f);
        taglineText.setAlpha(0f);

        AnimatorSet set = new AnimatorSet();
        set.playTogether(
                ObjectAnimator.ofFloat(logoContainer, View.SCALE_X, 0.75f, 1f),
                ObjectAnimator.ofFloat(logoContainer, View.SCALE_Y, 0.75f, 1f),
                ObjectAnimator.ofFloat(logoContainer, View.ALPHA, 0f, 1f),
                ObjectAnimator.ofFloat(brandText, View.ALPHA, 0f, 1f),
                ObjectAnimator.ofFloat(brandText, View.TRANSLATION_Y, 24f, 0f),
                ObjectAnimator.ofFloat(badgeText, View.ALPHA, 0f, 1f),
                ObjectAnimator.ofFloat(taglineText, View.ALPHA, 0f, 1f)
        );
        set.setDuration(850);
        set.setInterpolator(new OvershootInterpolator(1.08f));
        set.start();

        btnGetStarted.setOnClickListener(v -> {
            if (!resolvedSession) {
                splashProgress.setVisibility(View.VISIBLE);
                mainHandler.postDelayed(this::navigateNext, 200);
            } else {
                navigateNext();
            }
        });

        checkSessionInBackground();
    }

    private void checkSessionInBackground() {
        SessionManager session = new SessionManager(this);
        if (!session.hasSession()) {
            targetMain = false;
            resolvedSession = true;
            return;
        }
        splashProgress.setVisibility(View.VISIBLE);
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
                targetMain = FirebaseApiClient.checkEmailVerified(session.getIdToken());
            } catch (Exception e) {
                session.clear();
                targetMain = false;
            } finally {
                resolvedSession = true;
                if (targetMain) {
                    mainHandler.postDelayed(this::navigateNext, 1400);
                } else {
                    mainHandler.post(() -> splashProgress.setVisibility(View.GONE));
                }
            }
        });
    }

    private void navigateNext() {
        if (navigated || isFinishing() || isDestroyed()) return;
        if (!resolvedSession) {
            mainHandler.postDelayed(this::navigateNext, 180);
            return;
        }
        navigated = true;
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
