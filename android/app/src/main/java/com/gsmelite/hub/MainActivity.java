package com.gsmelite.hub;

import android.app.AlertDialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.text.Editable;
import android.text.InputType;
import android.text.TextWatcher;
import android.view.LayoutInflater;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.RadioGroup;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout;

import com.google.android.material.bottomnavigation.BottomNavigationView;
import com.gsmelite.hub.adapter.DepositListAdapter;
import com.gsmelite.hub.adapter.OrderListAdapter;
import com.gsmelite.hub.adapter.ServiceListAdapter;
import com.gsmelite.hub.model.DepositRecord;
import com.gsmelite.hub.model.GsmOrder;
import com.gsmelite.hub.model.GsmService;
import com.gsmelite.hub.model.ServiceField;
import com.gsmelite.hub.model.UserProfile;
import com.gsmelite.hub.network.FirebaseApiClient;
import com.gsmelite.hub.network.SessionManager;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends AppCompatActivity {

    private SessionManager session;
    private UserProfile userProfile = new UserProfile();
    private final List<GsmService> allServices = new ArrayList<>();
    private final List<GsmOrder> allOrders = new ArrayList<>();
    private final List<DepositRecord> allDeposits = new ArrayList<>();

    private String selectedCategory = "ALL";
    private String selectedOrderStatus = "ALL";
    private String searchQuery = "";

    private SwipeRefreshLayout swipeRefresh;
    private LinearLayout tabHome, tabServices, tabOrders, tabWallet;
    private TextView tvHeaderEmail, tvHeaderBalance, tvHomeBalance, tvHomeStats;
    private TextView tvServicesCount, tvServicesEmpty, tvOrdersEmpty, tvDepositsEmpty;
    private TextView tvWalletUserName, tvWalletUserBalance;
    private LinearLayout layoutCategoryChips;
    private EditText etSearchServices;
    private Button btnOrderAll, btnOrderPending, btnOrderProcessing, btnOrderCompleted, btnOrderFailed;

    private ServiceListAdapter featuredAdapter;
    private ServiceListAdapter allServicesAdapter;
    private OrderListAdapter ordersAdapter;
    private DepositListAdapter depositsAdapter;

    private final ExecutorService executor = Executors.newFixedThreadPool(2);
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        session = new SessionManager(this);
        if (!session.hasSession()) {
            startActivity(new Intent(this, AuthActivity.class));
            finish();
            return;
        }
        setContentView(R.layout.activity_main);
        bindViews();
        setupListeners();
        loadAllData();
    }

    private void bindViews() {
        swipeRefresh = findViewById(R.id.swipeRefresh);
        tabHome = findViewById(R.id.tabHome);
        tabServices = findViewById(R.id.tabServices);
        tabOrders = findViewById(R.id.tabOrders);
        tabWallet = findViewById(R.id.tabWallet);

        tvHeaderEmail = findViewById(R.id.tvHeaderEmail);
        tvHeaderBalance = findViewById(R.id.tvHeaderBalance);
        tvHomeBalance = findViewById(R.id.tvHomeBalance);
        tvHomeStats = findViewById(R.id.tvHomeStats);
        tvServicesCount = findViewById(R.id.tvServicesCount);
        tvServicesEmpty = findViewById(R.id.tvServicesEmpty);
        tvOrdersEmpty = findViewById(R.id.tvOrdersEmpty);
        tvDepositsEmpty = findViewById(R.id.tvDepositsEmpty);
        tvWalletUserName = findViewById(R.id.tvWalletUserName);
        tvWalletUserBalance = findViewById(R.id.tvWalletUserBalance);

        layoutCategoryChips = findViewById(R.id.layoutCategoryChips);
        etSearchServices = findViewById(R.id.etSearchServices);

        btnOrderAll = findViewById(R.id.btnOrderAll);
        btnOrderPending = findViewById(R.id.btnOrderPending);
        btnOrderProcessing = findViewById(R.id.btnOrderProcessing);
        btnOrderCompleted = findViewById(R.id.btnOrderCompleted);
        btnOrderFailed = findViewById(R.id.btnOrderFailed);

        ListView lvFeatured = findViewById(R.id.lvFeaturedServices);
        ListView lvAll = findViewById(R.id.lvAllServices);
        ListView lvOrders = findViewById(R.id.lvOrders);
        ListView lvDeposits = findViewById(R.id.lvDeposits);

        featuredAdapter = new ServiceListAdapter(this, this::openOrderDialog);
        allServicesAdapter = new ServiceListAdapter(this, this::openOrderDialog);
        ordersAdapter = new OrderListAdapter(this);
        depositsAdapter = new DepositListAdapter(this);

        lvFeatured.setAdapter(featuredAdapter);
        lvAll.setAdapter(allServicesAdapter);
        lvOrders.setAdapter(ordersAdapter);
        lvDeposits.setAdapter(depositsAdapter);

        tvHeaderEmail.setText(session.getEmail());
    }

    private void setupListeners() {
        BottomNavigationView bottomNav = findViewById(R.id.bottomNav);
        bottomNav.setOnItemSelectedListener(item -> {
            int id = item.getItemId();
            switchTab(id);
            return true;
        });

        swipeRefresh.setOnRefreshListener(this::loadAllData);
        findViewById(R.id.btnRefreshAll).setOnClickListener(v -> loadAllData());

        findViewById(R.id.btnQuickServices).setOnClickListener(v -> {
            bottomNav.setSelectedItemId(R.id.nav_services);
            switchTab(R.id.nav_services);
        });
        findViewById(R.id.btnQuickDeposit).setOnClickListener(v -> openDepositDialog());
        findViewById(R.id.btnOpenDepositDialog).setOnClickListener(v -> openDepositDialog());
        findViewById(R.id.btnQuickSupport).setOnClickListener(v -> callSupport());
        findViewById(R.id.btnContactSupport).setOnClickListener(v -> callSupport());
        findViewById(R.id.btnLogout).setOnClickListener(v -> logoutUser());

        etSearchServices.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            @Override public void onTextChanged(CharSequence s, int start, int before, int count) {
                searchQuery = s != null ? s.toString().trim().toLowerCase(Locale.ROOT) : "";
                applyServiceFilters();
            }
            @Override public void afterTextChanged(Editable s) {}
        });

        btnOrderAll.setOnClickListener(v -> setOrderFilter("ALL"));
        btnOrderPending.setOnClickListener(v -> setOrderFilter("pending"));
        btnOrderProcessing.setOnClickListener(v -> setOrderFilter("processing"));
        btnOrderCompleted.setOnClickListener(v -> setOrderFilter("completed"));
        btnOrderFailed.setOnClickListener(v -> setOrderFilter("failed"));
    }

    private void switchTab(int navId) {
        tabHome.setVisibility(navId == R.id.nav_home ? View.VISIBLE : View.GONE);
        tabServices.setVisibility(navId == R.id.nav_services ? View.VISIBLE : View.GONE);
        tabOrders.setVisibility(navId == R.id.nav_orders ? View.VISIBLE : View.GONE);
        tabWallet.setVisibility(navId == R.id.nav_wallet ? View.VISIBLE : View.GONE);
    }

    private String ensureFreshToken() throws Exception {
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
        return session.getIdToken();
    }

    private void loadAllData() {
        swipeRefresh.setRefreshing(true);
        executor.execute(() -> {
            String firstError = null;
            UserProfile profile = userProfile;
            List<GsmService> services = new ArrayList<>();
            List<GsmOrder> orders = new ArrayList<>();
            List<DepositRecord> deposits = new ArrayList<>();
            boolean servicesLoaded = false;

            try {
                String token = ensureFreshToken();
                try {
                    profile = FirebaseApiClient.fetchOrCreateUserProfile(
                            session.getUid(), session.getEmail(), token);
                } catch (Exception e) {
                    firstError = e.getMessage();
                }
                try {
                    services = FirebaseApiClient.fetchActiveServices(token);
                    servicesLoaded = true;
                } catch (Exception e) {
                    if (firstError == null) firstError = e.getMessage();
                }
                try {
                    orders = FirebaseApiClient.fetchUserOrders(session.getUid(), token);
                } catch (Exception e) {
                    if (firstError == null) firstError = e.getMessage();
                }
                try {
                    deposits = FirebaseApiClient.fetchUserDeposits(session.getUid(), token);
                } catch (Exception e) {
                    if (firstError == null) firstError = e.getMessage();
                }
            } catch (Exception authErr) {
                firstError = authErr.getMessage();
            }

            final UserProfile finalProfile = profile;
            final List<GsmService> finalServices = services;
            final List<GsmOrder> finalOrders = orders;
            final List<DepositRecord> finalDeposits = deposits;
            final boolean finalServicesLoaded = servicesLoaded;
            final String finalError = firstError;

            mainHandler.post(() -> {
                swipeRefresh.setRefreshing(false);
                if (finalProfile != null) userProfile = finalProfile;
                if (finalServicesLoaded) {
                    allServices.clear();
                    allServices.addAll(finalServices);
                }
                allOrders.clear();
                allOrders.addAll(finalOrders);
                allDeposits.clear();
                allDeposits.addAll(finalDeposits);
                renderDashboard();
                if (finalError != null && !finalError.isEmpty()) {
                    Toast.makeText(this, "تعذر تحديث بعض البيانات: " + finalError, Toast.LENGTH_LONG).show();
                }
            });
        });
    }

    private void renderDashboard() {
        String balText = String.format(Locale.US, "$%.2f", userProfile.credits);
        tvHeaderBalance.setText(balText);
        tvHomeBalance.setText(balText);
        tvWalletUserBalance.setText("الرصيد الحالي: " + balText);
        tvWalletUserName.setText(
                (userProfile.displayName != null && !userProfile.displayName.isEmpty()
                        ? userProfile.displayName : userProfile.email)
        );
        tvHeaderEmail.setText(userProfile.email);
        tvHomeStats.setText("الخدمات المتوفرة: " + allServices.size() + "  •  طلباتي: " + allOrders.size());

        List<GsmService> featured = allServices.size() > 8
                ? new ArrayList<>(allServices.subList(0, 8))
                : new ArrayList<>(allServices);
        featuredAdapter.setItems(featured);

        buildCategoryChips();
        applyServiceFilters();
        applyOrderFilter();
        depositsAdapter.setItems(allDeposits);
        tvDepositsEmpty.setVisibility(allDeposits.isEmpty() ? View.VISIBLE : View.GONE);
    }

    private void buildCategoryChips() {
        layoutCategoryChips.removeAllViews();
        Set<String> cats = new LinkedHashSet<>();
        cats.add("ALL");
        for (GsmService s : allServices) {
            if (s.category != null && !s.category.trim().isEmpty()) {
                cats.add(s.category.trim());
            }
        }
        int padH = dpToPx(14);
        int marginEnd = dpToPx(8);
        for (String cat : cats) {
            androidx.appcompat.widget.AppCompatButton chip = new androidx.appcompat.widget.AppCompatButton(this);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, dpToPx(36));
            lp.setMarginEnd(marginEnd);
            chip.setLayoutParams(lp);
            chip.setPadding(padH, 0, padH, 0);
            chip.setAllCaps(false);
            chip.setStateListAnimator(null);
            chip.setTextSize(12);
            chip.setText("ALL".equals(cat) ? "الكل" : cat);

            boolean active = cat.equalsIgnoreCase(selectedCategory);
            chip.setBackgroundResource(active ? R.drawable.bg_btn_primary : R.drawable.bg_btn_outline);
            chip.setTextColor(ContextCompat.getColor(
                    this, active ? R.color.text_on_dark : R.color.text_primary));

            chip.setOnClickListener(v -> {
                selectedCategory = cat;
                buildCategoryChips();
                applyServiceFilters();
            });
            layoutCategoryChips.addView(chip);
        }
    }

    private void applyServiceFilters() {
        List<GsmService> filtered = new ArrayList<>();
        for (GsmService s : allServices) {
            boolean catMatch = "ALL".equalsIgnoreCase(selectedCategory)
                    || (s.category != null && s.category.equalsIgnoreCase(selectedCategory));
            if (!catMatch) continue;

            if (!searchQuery.isEmpty()) {
                String hay = (s.name + " " + s.category + " " + s.description + " " + s.groupName)
                        .toLowerCase(Locale.ROOT);
                if (!hay.contains(searchQuery)) continue;
            }
            filtered.add(s);
        }
        allServicesAdapter.setItems(filtered);
        tvServicesCount.setText("الخدمات المتوفرة (" + filtered.size() + ")");
        tvServicesEmpty.setVisibility(filtered.isEmpty() ? View.VISIBLE : View.GONE);
    }

    private void setOrderFilter(String status) {
        selectedOrderStatus = status;
        styleOrderFilterBtn(btnOrderAll, "ALL".equals(status));
        styleOrderFilterBtn(btnOrderPending, "pending".equals(status));
        styleOrderFilterBtn(btnOrderProcessing, "processing".equals(status));
        styleOrderFilterBtn(btnOrderCompleted, "completed".equals(status));
        styleOrderFilterBtn(btnOrderFailed, "failed".equals(status));
        applyOrderFilter();
    }

    private void styleOrderFilterBtn(Button btn, boolean active) {
        btn.setBackgroundResource(active ? R.drawable.bg_btn_primary : R.drawable.bg_btn_outline);
        btn.setTextColor(ContextCompat.getColor(
                this, active ? R.color.text_on_dark : R.color.text_primary));
    }

    private void applyOrderFilter() {
        List<GsmOrder> filtered = new ArrayList<>();
        for (GsmOrder o : allOrders) {
            if ("ALL".equals(selectedOrderStatus) || selectedOrderStatus.equalsIgnoreCase(o.status)) {
                filtered.add(o);
            }
        }
        ordersAdapter.setItems(filtered);
        tvOrdersEmpty.setVisibility(filtered.isEmpty() ? View.VISIBLE : View.GONE);
    }

    private List<ServiceField> resolveEffectiveFields(GsmService service) {
        if (service.customFields != null && !service.customFields.isEmpty()) {
            return service.customFields;
        }
        List<ServiceField> fallback = new ArrayList<>();
        String cat = (service.category + " " + service.name).toLowerCase(Locale.ROOT);
        if (cat.contains("social") || cat.contains("instagram") || cat.contains("facebook") || cat.contains("tiktok")) {
            fallback.add(new ServiceField("account_email", "البريد الإلكتروني أو الهاتف المرتبط بالحساب", "email", "name@example.com", true));
            fallback.add(new ServiceField("account_link", "اسم المستخدم أو رابط الحساب", "text", "@username", true));
            fallback.add(new ServiceField("recovery_notes", "تفاصيل إضافية (اختياري)", "textarea", "معلومات تساعد في استرجاع الحساب", false));
        } else if (cat.contains("server") || cat.contains("tool") || cat.contains("license")) {
            fallback.add(new ServiceField("username_or_email", "اسم المستخدم أو البريد المسجل", "text", "user@example.com", true));
        } else {
            fallback.add(new ServiceField("imei", "رقم IMEI أو السيريال (Serial Number)", "text", "أدخل 15 رقم IMEI أو السيريال", true));
        }
        return fallback;
    }

    private void openOrderDialog(GsmService service) {
        View dialogView = LayoutInflater.from(this).inflate(R.layout.dialog_order_service, null);
        AlertDialog dialog = new AlertDialog.Builder(this).setView(dialogView).create();

        TextView tvTitle = dialogView.findViewById(R.id.tvDialogServiceTitle);
        TextView tvDesc = dialogView.findViewById(R.id.tvDialogServiceDesc);
        TextView tvPrice = dialogView.findViewById(R.id.tvDialogPriceInfo);
        TextView tvBal = dialogView.findViewById(R.id.tvDialogBalanceInfo);
        LinearLayout container = dialogView.findViewById(R.id.layoutDynamicOrderFields);
        Button btnCancel = dialogView.findViewById(R.id.btnCancelOrderDialog);
        Button btnConfirm = dialogView.findViewById(R.id.btnConfirmOrderDialog);

        tvTitle.setText(service.name);
        tvDesc.setText(service.description != null && !service.description.isEmpty()
                ? service.description : (service.category + " • " + service.deliveryTime));
        tvPrice.setText(String.format(Locale.US, "السعر: $%.2f", service.price));
        tvBal.setText(String.format(Locale.US, "رصيدك: $%.2f", userProfile.credits));

        List<ServiceField> fields = resolveEffectiveFields(service);
        Map<ServiceField, EditText> fieldInputs = new LinkedHashMap<>();

        for (ServiceField f : fields) {
            TextView lbl = new TextView(this);
            lbl.setText(f.label + (f.required ? " *" : ""));
            lbl.setTextColor(ContextCompat.getColor(this, R.color.text_primary));
            lbl.setTextSize(13);
            LinearLayout.LayoutParams lblLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            lblLp.topMargin = dpToPx(10);
            lbl.setLayoutParams(lblLp);
            container.addView(lbl);

            EditText et = new EditText(this);
            et.setBackgroundResource(R.drawable.bg_input_field);
            et.setHint(f.placeholder != null ? f.placeholder : "");
            et.setTextColor(ContextCompat.getColor(this, R.color.text_primary));
            et.setTextSize(14);
            et.setPadding(dpToPx(12), dpToPx(10), dpToPx(12), dpToPx(10));
            if ("email".equalsIgnoreCase(f.type)) {
                et.setInputType(InputType.TYPE_TEXT_VARIATION_EMAIL_ADDRESS);
            } else if ("tel".equalsIgnoreCase(f.type)) {
                et.setInputType(InputType.TYPE_CLASS_PHONE);
            } else if ("number".equalsIgnoreCase(f.type)) {
                et.setInputType(InputType.TYPE_CLASS_NUMBER);
            } else if ("textarea".equalsIgnoreCase(f.type)) {
                et.setInputType(InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_FLAG_MULTI_LINE);
                et.setMinLines(2);
            }
            LinearLayout.LayoutParams etLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            etLp.topMargin = dpToPx(4);
            et.setLayoutParams(etLp);
            container.addView(et);
            fieldInputs.put(f, et);
        }

        btnCancel.setOnClickListener(v -> dialog.dismiss());
        btnConfirm.setOnClickListener(v -> {
            if (userProfile.credits < service.price) {
                Toast.makeText(this, "الرصيد غير كافٍ. يرجى شحن المحفظة أولاً.", Toast.LENGTH_LONG).show();
                return;
            }
            List<Map<String, String>> customInputs = new ArrayList<>();
            StringBuilder summary = new StringBuilder();
            for (Map.Entry<ServiceField, EditText> entry : fieldInputs.entrySet()) {
                ServiceField sf = entry.getKey();
                String val = entry.getValue().getText().toString().trim();
                if (sf.required && val.isEmpty()) {
                    Toast.makeText(this, "يرجى تعبئة: " + sf.label, Toast.LENGTH_SHORT).show();
                    return;
                }
                if (!val.isEmpty()) {
                    Map<String, String> item = new LinkedHashMap<>();
                    item.put("key", sf.key);
                    item.put("label", sf.label);
                    item.put("value", val);
                    customInputs.add(item);
                    if (summary.length() > 0) summary.append(" · ");
                    summary.append(val);
                }
            }

            btnConfirm.setEnabled(false);
            btnConfirm.setText("جاري التنفيذ...");
            executor.execute(() -> {
                try {
                    String token = ensureFreshToken();
                    String resMsg = FirebaseApiClient.placeOrder(
                            userProfile, service, summary.toString(), customInputs, token);
                    mainHandler.post(() -> {
                        dialog.dismiss();
                        Toast.makeText(this, "تم إرسال الطلب (" + resMsg + ")", Toast.LENGTH_LONG).show();
                        loadAllData();
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        btnConfirm.setEnabled(true);
                        btnConfirm.setText("تأكيد وإرسال الطلب");
                        Toast.makeText(this, "فشل تنفيذ الطلب: " + e.getMessage(), Toast.LENGTH_LONG).show();
                    });
                }
            });
        });

        dialog.show();
    }

    private void openDepositDialog() {
        View dialogView = LayoutInflater.from(this).inflate(R.layout.dialog_deposit, null);
        AlertDialog dialog = new AlertDialog.Builder(this).setView(dialogView).create();

        EditText etAmount = dialogView.findViewById(R.id.etDepositAmount);
        RadioGroup rgMethod = dialogView.findViewById(R.id.rgDepositMethod);
        EditText etDetails = dialogView.findViewById(R.id.etDepositDetails);
        Button btnCancel = dialogView.findViewById(R.id.btnCancelDeposit);
        Button btnSubmit = dialogView.findViewById(R.id.btnSubmitDeposit);

        btnCancel.setOnClickListener(v -> dialog.dismiss());
        btnSubmit.setOnClickListener(v -> {
            String amtStr = etAmount.getText().toString().trim();
            double amount;
            try {
                amount = Double.parseDouble(amtStr);
            } catch (Exception e) {
                amount = 0;
            }
            if (amount <= 0) {
                Toast.makeText(this, "أدخل مبلغاً صحيحاً أكبر من 0.", Toast.LENGTH_SHORT).show();
                return;
            }
            int checkedId = rgMethod.getCheckedRadioButtonId();
            String method = "crypto";
            if (checkedId == R.id.rbMethodBinance) method = "binance_pay";
            else if (checkedId == R.id.rbMethodLocal) method = "local_transfer";

            String details = etDetails.getText().toString().trim();
            double finalAmount = Math.round(amount * 100.0) / 100.0;
            String finalMethod = method;

            btnSubmit.setEnabled(false);
            btnSubmit.setText("جاري الإرسال...");
            executor.execute(() -> {
                try {
                    String token = ensureFreshToken();
                    FirebaseApiClient.createDepositRequest(
                            session.getUid(), session.getEmail(), finalAmount, finalMethod, details, token);
                    mainHandler.post(() -> {
                        dialog.dismiss();
                        Toast.makeText(this, "تم إرسال طلب شحن الرصيد بنجاح.", Toast.LENGTH_LONG).show();
                        loadAllData();
                    });
                } catch (Exception e) {
                    mainHandler.post(() -> {
                        btnSubmit.setEnabled(true);
                        btnSubmit.setText("إرسال طلب الإيداع");
                        Toast.makeText(this, "فشل إرسال الطلب: " + e.getMessage(), Toast.LENGTH_LONG).show();
                    });
                }
            });
        });

        dialog.show();
    }

    private void callSupport() {
        Intent intent = new Intent(Intent.ACTION_DIAL, Uri.parse("tel:772654542"));
        startActivity(intent);
    }

    private void logoutUser() {
        session.clear();
        Intent intent = new Intent(this, AuthActivity.class);
        intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TASK);
        startActivity(intent);
        finish();
    }

    private int dpToPx(int dp) {
        return Math.round(dp * getResources().getDisplayMetrics().density);
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        executor.shutdownNow();
    }
}
