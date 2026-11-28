package com.gsmelite.hub;

import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;

import com.gsmelite.hub.network.FirebaseApiClient;
import com.gsmelite.hub.network.SessionManager;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class AuthActivity extends AppCompatActivity {

    private boolean isRegisterMode = false;
    private String pendingIdToken = "";
    private String pendingRefreshToken = "";
    private String pendingUid = "";
    private String pendingEmail = "";
    private long pendingExpiresIn = 3600;

    private Button btnModeLogin, btnModeRegister, btnForgotPassword, btnSubmitAuth;
    private Button btnCheckVerify, btnResendVerify, btnBackToLogin;
    private LinearLayout layoutAuthForm, layoutRegisterFields, layoutVerifyBox;
    private TextView tvFormTitle, tvFormHint, tvAuthError, tvAuthSuccess, tvVerifyDesc;
    private EditText etFirstName, etLastName, etPhone, etEmail, etPassword;
    private ProgressBar authProgress;

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_auth);

        btnModeLogin = findViewById(R.id.btnModeLogin);
        btnModeRegister = findViewById(R.id.btnModeRegister);
        btnForgotPassword = findViewById(R.id.btnForgotPassword);
        btnSubmitAuth = findViewById(R.id.btnSubmitAuth);
        btnCheckVerify = findViewById(R.id.btnCheckVerify);
        btnResendVerify = findViewById(R.id.btnResendVerify);
        btnBackToLogin = findViewById(R.id.btnBackToLogin);

        layoutAuthForm = findViewById(R.id.layoutAuthForm);
        layoutRegisterFields = findViewById(R.id.layoutRegisterFields);
        layoutVerifyBox = findViewById(R.id.layoutVerifyBox);

        tvFormTitle = findViewById(R.id.tvFormTitle);
        tvFormHint = findViewById(R.id.tvFormHint);
        tvAuthError = findViewById(R.id.tvAuthError);
        tvAuthSuccess = findViewById(R.id.tvAuthSuccess);
        tvVerifyDesc = findViewById(R.id.tvVerifyDesc);

        etFirstName = findViewById(R.id.etFirstName);
        etLastName = findViewById(R.id.etLastName);
        etPhone = findViewById(R.id.etPhone);
        etEmail = findViewById(R.id.etEmail);
        etPassword = findViewById(R.id.etPassword);
        authProgress = findViewById(R.id.authProgress);

        btnModeLogin.setOnClickListener(v -> switchMode(false));
        btnModeRegister.setOnClickListener(v -> switchMode(true));
        btnSubmitAuth.setOnClickListener(v -> submitAuth());
        btnForgotPassword.setOnClickListener(v -> resetPassword());
        btnCheckVerify.setOnClickListener(v -> checkVerification());
        btnResendVerify.setOnClickListener(v -> resendVerification());
        btnBackToLogin.setOnClickListener(v -> {
            layoutVerifyBox.setVisibility(View.GONE);
            layoutAuthForm.setVisibility(View.VISIBLE);
            switchMode(false);
        });

        switchMode(false);
    }

    private void switchMode(boolean register) {
        isRegisterMode = register;
        clearMessages();
        layoutVerifyBox.setVisibility(View.GONE);
        layoutAuthForm.setVisibility(View.VISIBLE);

        if (register) {
            btnModeRegister.setBackgroundResource(R.drawable.bg_btn_emerald);
            btnModeRegister.setTextColor(ContextCompat.getColor(this, R.color.text_on_dark));
            btnModeLogin.setBackgroundColor(android.graphics.Color.TRANSPARENT);
            btnModeLogin.setTextColor(ContextCompat.getColor(this, R.color.text_secondary));
            layoutRegisterFields.setVisibility(View.VISIBLE);
            btnForgotPassword.setVisibility(View.GONE);
            tvFormTitle.setText("إنشاء حساب جديد");
            tvFormHint.setText("سجل بياناتك لفتح حسابك واستخدام خدمات التطبيق");
            btnSubmitAuth.setText("إنشاء الحساب الآن");
        } else {
            btnModeLogin.setBackgroundResource(R.drawable.bg_btn_emerald);
            btnModeLogin.setTextColor(ContextCompat.getColor(this, R.color.text_on_dark));
            btnModeRegister.setBackgroundColor(android.graphics.Color.TRANSPARENT);
            btnModeRegister.setTextColor(ContextCompat.getColor(this, R.color.text_secondary));
            layoutRegisterFields.setVisibility(View.GONE);
            btnForgotPassword.setVisibility(View.VISIBLE);
            tvFormTitle.setText("مرحباً بعودتك");
            tvFormHint.setText("أدخل البريد الإلكتروني وكلمة المرور للمتابعة");
            btnSubmitAuth.setText("دخول إلى التطبيق");
        }
    }

    private void setBusy(boolean busy) {
        authProgress.setVisibility(busy ? View.VISIBLE : View.GONE);
        btnSubmitAuth.setEnabled(!busy);
        btnModeLogin.setEnabled(!busy);
        btnModeRegister.setEnabled(!busy);
        btnCheckVerify.setEnabled(!busy);
        btnResendVerify.setEnabled(!busy);
    }

    private void clearMessages() {
        tvAuthError.setVisibility(View.GONE);
        tvAuthSuccess.setVisibility(View.GONE);
    }

    private void showError(String msg) {
        tvAuthSuccess.setVisibility(View.GONE);
        tvAuthError.setText(msg);
        tvAuthError.setVisibility(View.VISIBLE);
    }

    private void showSuccess(String msg) {
        tvAuthError.setVisibility(View.GONE);
        tvAuthSuccess.setText(msg);
        tvAuthSuccess.setVisibility(View.VISIBLE);
    }

    private void submitAuth() {
        clearMessages();
        String email = etEmail.getText().toString().trim();
        String password = etPassword.getText().toString();

        if (email.isEmpty() || !email.contains("@")) {
            showError("يرجى إدخال بريد إلكتروني صحيح.");
            return;
        }
        if (password.length() < 6) {
            showError("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
            return;
        }

        if (isRegisterMode) {
            String first = etFirstName.getText().toString().trim();
            String last = etLastName.getText().toString().trim();
            String phone = etPhone.getText().toString().trim();
            if (first.isEmpty() || last.isEmpty()) {
                showError("يرجى إدخال الاسم الأول والأخير.");
                return;
            }
            setBusy(true);
            executor.execute(() -> {
                try {
                    FirebaseApiClient.AuthResponse res =
                            FirebaseApiClient.registerWithEmail(email, password, first, last, phone);
                    mainHandler.post(() -> {
                        setBusy(false);
                        showVerificationScreen(res);
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        setBusy(false);
                        showError(e.getMessage() != null ? e.getMessage() : "تعذر إنشاء الحساب.");
                    });
                }
            });
        } else {
            setBusy(true);
            executor.execute(() -> {
                try {
                    FirebaseApiClient.AuthResponse res =
                            FirebaseApiClient.signInWithEmail(email, password);
                    mainHandler.post(() -> {
                        setBusy(false);
                        if (!res.emailVerified) {
                            showVerificationScreen(res);
                        } else {
                            completeSignIn(res);
                        }
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        setBusy(false);
                        showError(e.getMessage() != null ? e.getMessage() : "فشل تسجيل الدخول.");
                    });
                }
            });
        }
    }

    private void showVerificationScreen(FirebaseApiClient.AuthResponse res) {
        pendingUid = res.uid;
        pendingEmail = res.email;
        pendingIdToken = res.idToken;
        pendingRefreshToken = res.refreshToken;
        pendingExpiresIn = res.expiresIn;

        layoutAuthForm.setVisibility(View.GONE);
        layoutVerifyBox.setVisibility(View.VISIBLE);
        tvVerifyDesc.setText("تم إرسال رابط التفعيل إلى: " + pendingEmail + "\nافتح البريد ثم اضغط زر التحقق أدناه.");
    }

    private void checkVerification() {
        if (pendingIdToken.isEmpty()) return;
        clearMessages();
        setBusy(true);
        executor.execute(() -> {
            try {
                boolean ok = FirebaseApiClient.checkEmailVerified(pendingIdToken);
                mainHandler.post(() -> {
                    setBusy(false);
                    if (ok) {
                        FirebaseApiClient.AuthResponse res = new FirebaseApiClient.AuthResponse();
                        res.uid = pendingUid;
                        res.email = pendingEmail;
                        res.idToken = pendingIdToken;
                        res.refreshToken = pendingRefreshToken;
                        res.expiresIn = pendingExpiresIn;
                        res.emailVerified = true;
                        completeSignIn(res);
                    } else {
                        tvVerifyDesc.setText("لم يتم تأكيد البريد الإلكتروني بعد (" + pendingEmail + "). يرجى الضغط على رابط التفعيل في رسالتك ثم المحاولة مجدداً.");
                    }
                });
            } catch (Exception e) {
                mainHandler.post(() -> {
                    setBusy(false);
                    tvVerifyDesc.setText("حدث خطأ أثناء التحقق: " + e.getMessage());
                });
            }
        });
    }

    private void resendVerification() {
        if (pendingIdToken.isEmpty()) return;
        setBusy(true);
        executor.execute(() -> {
            try {
                FirebaseApiClient.resendVerificationEmail(pendingIdToken);
                mainHandler.post(() -> {
                    setBusy(false);
                    tvVerifyDesc.setText("تمت إعادة إرسال رابط التفعيل إلى " + pendingEmail + " بنجاح.");
                });
            } catch (Exception e) {
                mainHandler.post(() -> {
                    setBusy(false);
                    tvVerifyDesc.setText("تعذر إعادة الإرسال: " + e.getMessage());
                });
            }
        });
    }

    private void resetPassword() {
        clearMessages();
        String email = etEmail.getText().toString().trim();
        if (email.isEmpty() || !email.contains("@")) {
            showError("أدخل بريدك الإلكتروني أولاً لاستعادة كلمة المرور.");
            return;
        }
        setBusy(true);
        executor.execute(() -> {
            try {
                FirebaseApiClient.sendPasswordReset(email);
                mainHandler.post(() -> {
                    setBusy(false);
                    showSuccess("تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك.");
                });
            } catch (Exception e) {
                mainHandler.post(() -> {
                    setBusy(false);
                    showError(e.getMessage() != null ? e.getMessage() : "تعذر إرسال رابط الاستعادة.");
                });
            }
        });
    }

    private void completeSignIn(FirebaseApiClient.AuthResponse res) {
        SessionManager session = new SessionManager(this);
        session.saveSession(res.uid, res.email, res.idToken, res.refreshToken, res.expiresIn);
        Intent intent = new Intent(this, MainActivity.class);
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
