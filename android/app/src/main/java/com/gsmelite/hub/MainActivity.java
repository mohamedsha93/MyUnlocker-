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
import android.widget.ImageButton;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ListView;
import android.widget.RadioGroup;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.ContextCompat;
import androidx.swiperefreshlayout.widget.SwipeRefreshLayout;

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
    private String selectedHomeScope = "ALL";
    private String selectedOrderStatus = "ALL";
    private String searchQuery = "";

    private SwipeRefreshLayout swipeRefresh;
    private LinearLayout tabHome, tabServices, tabOrders, tabWallet;
    private TextView tvSelectedHubScope, tvHeaderEmail, tvHeaderBalance, tvHomeBalance, tvHomeStats;
    private TextView tvMetricServicesCount, tvMetricOrdersCount;
    private TextView tvServicesCount, tvServicesEmpty, tvOrdersEmpty, tvDepositsEmpty;
    private TextView tvWalletUserName, tvWalletUserBalance;
    private LinearLayout layoutCategoryChips;
    private EditText etSearchServices;
    private Button btnOrderAll, btnOrderPending, btnOrderProcessing, btnOrderCompleted, btnOrderFailed;

    private ImageButton btnCircleUnlock, btnCircleFrp, btnCircleIcloud, btnCircleSocial, btnCircleDev;
    private ImageView navIconHome, navIconServices, navIconOrders, navIconWallet;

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
        switchTab(R.id.navBtnHome);
        loadAllData();
    }

    private void bindViews() {
        swipeRefresh = findViewById(R.id.swipeRefresh);
        tabHome = findViewById(R.id.tabHome);
        tabServices = findViewById(R.id.tabServices);
        tabOrders = findViewById(R.id.tabOrders);
        tabWallet = findViewById(R.id.tabWallet);

        tvSelectedHubScope = findViewById(R.id.tvSelectedHubScope);
        tvHeaderEmail = findViewById(R.id.tvHeaderEmail);
        tvHeaderBalance = findViewById(R.id.tvHeaderBalance);
        tvHomeBalance = findViewById(R.id.tvHomeBalance);
        tvHomeStats = findViewById(R.id.tvHomeStats);
        tvMetricServicesCount = findViewById(R.id.tvMetricServicesCount);
        tvMetricOrdersCount = findViewById(R.id.tvMetricOrdersCount);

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

        btnCircleUnlock = findViewById(R.id.btnCircleUnlock);
        btnCircleFrp = findViewById(R.id.btnCircleFrp);
        btnCircleIcloud = findViewById(R.id.btnCircleIcloud);
        btnCircleSocial = findViewById(R.id.btnCircleSocial);
        btnCircleDev = findViewById(R.id.btnCircleDev);

        navIconHome = findViewById(R.id.navIconHome);
        navIconServices = findViewById(R.id.navIconServices);
        navIconOrders = findViewById(R.id.navIconOrders);
        navIconWallet = findViewById(R.id.navIconWallet);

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
        findViewById(R.id.navBtnHome).setOnClickListener(v -> switchTab(R.id.navBtnHome));
        findViewById(R.id.navBtnServices).setOnClickListener(v -> switchTab(R.id.navBtnServices));
        findViewById(R.id.navBtnOrders).setOnClickListener(v -> switchTab(R.id.navBtnOrders));
        findViewById(R.id.navBtnWallet).setOnClickListener(v -> switchTab(R.id.navBtnWallet));

        swipeRefresh.setOnRefreshListener(this::loadAllData);
        findViewById(R.id.btnRefreshAll).setOnClickListener(v -> loadAllData());

        findViewById(R.id.btnQuickServices).setOnClickListener(v -> switchTab(R.id.navBtnServices));
        findViewById(R.id.btnQuickDeposit).setOnClickListener(v -> openDepositDialog());
        findViewById(R.id.btnTileOrders).setOnClickListener(v -> switchTab(R.id.navBtnOrders));
        findViewById(R.id.btnQuickSupport).setOnClickListener(v -> callSupport());

        findViewById(R.id.btnServicesBackHome).setOnClickListener(v -> switchTab(R.id.navBtnHome));
        findViewById(R.id.btnServicesToOrders).setOnClickListener(v -> switchTab(R.id.navBtnOrders));

        findViewById(R.id.btnOpenDepositDialog).setOnClickListener(v -> openDepositDialog());
        findViewById(R.id.btnContactSupport).setOnClickListener(v -> callSupport());
        findViewById(R.id.btnLogout).setOnClickListener(v -> logoutUser());

        // Top 5 Circular Category Selectors
        btnCircleUnlock.setOnClickListener(v -> selectHomeScope("UNLOCK", "فك الشفرات و IMEI", btnCircleUnlock));
        btnCircleFrp.setOnClickListener(v -> selectHomeScope("FRP", "تخطي حساب جوجل FRP", btnCircleFrp));
        btnCircleIcloud.setOnClickListener(v -> selectHomeScope("ICLOUD", "تخطي iCloud", btnCircleIcloud));
        btnCircleSocial.setOnClickListener(v -> selectHomeScope("SOCIAL", "استرجاع حسابات التواصل", btnCircleSocial));
        btnCircleDev.setOnClickListener(v -> selectHomeScope("DEV", "تطوير التطبيقات والمواقع", btnCircleDev));

        findViewById(R.id.cardPromoBanner).setOnClickListener(v -> {
            switchTab(R.id.navBtnServices);
            etSearchServices.setText("");
            selectedCategory = "ALL";
            buildCategoryChips();
            applyServiceFilters();
        });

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

    private void selectHomeScope(String scopeKey, String titleLabel, ImageButton activeBtn) {
        if (scopeKey.equals(selectedHomeScope)) {
            selectedHomeScope = "ALL";
            tvSelectedHubScope.setText("اختر القسم • GSM ELITE");
        } else {
            selectedHomeScope = scopeKey;
            tvSelectedHubScope.setText("القسم المحدد • " + titleLabel);
        }

        ImageButton[] allBtns = {btnCircleUnlock, btnCircleFrp, btnCircleIcloud, btnCircleSocial, btnCircleDev};
        for (ImageButton b : allBtns) {
            boolean isSel = !"ALL".equals(selectedHomeScope) && b == activeBtn;
            b.setBackgroundResource(isSel ? R.drawable.bg_circle_dark : R.drawable.bg_circle_light);
            b.setColorFilter(ContextCompat.getColor(
                    this, isSel ? R.color.text_on_dark : R.color.brand_obsidian));
        }
        renderFeaturedList();
    }

    private void switchTab(int navBtnId) {
        tabHome.setVisibility(navBtnId == R.id.navBtnHome ? View.VISIBLE : View.GONE);
        tabServices.setVisibility(navBtnId == R.id.navBtnServices ? View.VISIBLE : View.GONE);
        tabOrders.setVisibility(navBtnId == R.id.navBtnOrders ? View.VISIBLE : View.GONE);
        tabWallet.setVisibility(navBtnId == R.id.navBtnWallet ? View.VISIBLE : View.GONE);

        styleNavIcon(navIconHome, navBtnId == R.id.navBtnHome);
        styleNavIcon(navIconServices, navBtnId == R.id.navBtnServices);
        styleNavIcon(navIconOrders, navBtnId == R.id.navBtnOrders);
        styleNavIcon(navIconWallet, navBtnId == R.id.navBtnWallet);
    }

    private void styleNavIcon(ImageView icon, boolean active) {
        if (active) {
            icon.setBackgroundResource(R.drawable.bg_circle_dark);
            icon.setColorFilter(ContextCompat.getColor(this, R.color.text_on_dark));
        } else {
            icon.setBackgroundColor(android.graphics.Color.TRANSPARENT);
            icon.setColorFilter(ContextCompat.getColor(this, R.color.text_secondary));
        }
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
        tvHomeStats.setText(allServices.size() + " خدمة متوفرة • " + allOrders.size() + " طلب مسجل");
        tvMetricServicesCount.setText(String.valueOf(allServices.size()));
        tvMetricOrdersCount.setText(String.valueOf(allOrders.size()));

        renderFeaturedList();
        buildCategoryChips();
        applyServiceFilters();
        applyOrderFilter();
        depositsAdapter.setItems(allDeposits);
        tvDepositsEmpty.setVisibility(allDeposits.isEmpty() ? View.VISIBLE : View.GONE);
    }

    private void renderFeaturedList() {
        List<GsmService> matches = new ArrayList<>();
        for (GsmService s : allServices) {
            if ("ALL".equals(selectedHomeScope)) {
                matches.add(s);
            } else {
                String hay = (s.name + " " + s.category + " " + s.groupName + " " + s.description)
                        .toLowerCase(Locale.ROOT);
                boolean hit = false;
                if ("UNLOCK".equals(selectedHomeScope) && (hay.contains("imei") || hay.contains("unlock") || hay.contains("شفر"))) hit = true;
                else if ("FRP".equals(selectedHomeScope) && (hay.contains("frp") || hay.contains("google") || hay.contains("samsung") || hay.contains("xiaomi"))) hit = true;
                else if ("ICLOUD".equals(selectedHomeScope) && (hay.contains("icloud") || hay.contains("apple") || hay.contains("fmi"))) hit = true;
                else if ("SOCIAL".equals(selectedHomeScope) && (hay.contains("social") || hay.contains("instagram") || hay.contains("facebook") || hay.contains("tiktok") || hay.contains("تواصل"))) hit = true;
                else if ("DEV".equals(selectedHomeScope) && (hay.contains("app") || hay.contains("web") || hay.contains("dev") || hay.contains("تطوير") || hay.contains("موقع"))) hit = true;
                if (hit) matches.add(s);
            }
            if (matches.size() >= 10) break;
        }
        if (matches.isEmpty() && !allServices.isEmpty()) {
            int max = Math.min(8, allServices.size());
            matches.addAll(allServices.subList(0, max));
        }
        featuredAdapter.setItems(matches);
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
            chip.setBackgroundResource(active ? R.drawable.bg_btn_obsidian : R.drawable.bg_btn_outline);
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
        btn.setBackgroundResource(active ? R.drawable.bg_btn_obsidian : R.drawable.bg_btn_outline);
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
        if (cat.contains("social") || cat.contains("instagram") || cat.contains("facebook") || cat.contains("tiktok") || cat.contains("تواصل")) {
            fallback.add(new ServiceField("account_email", "البريد الإلكتروني أو الهاتف المرتبط بالحساب", "email", "name@example.com", true));
            fallback.add(new ServiceField("account_link", "اسم المستخدم أو رابط الحساب", "text", "@username", true));
            fallback.add(new ServiceField("recovery_notes", "تفاصيل إضافية (اختياري)", "textarea", "معلومات تساعد في استرجاع الحساب", false));
        } else if (cat.contains("app") || cat.contains("web") || cat.contains("dev") || cat.contains("تطوير") || cat.contains("موقع")) {
            fallback.add(new ServiceField("project_brief", "وصف المشروع / التطبيق المطلوب", "textarea", "اشرح فكرة التطبيق أو الموقع", true));
            fallback.add(new ServiceField("contact_info", "رقم الواتساب أو البريد للتواصل", "text", "772654542", true));
        } else if (cat.contains("server") || cat.contains("tool") || cat.contains("license") || cat.contains("rent")) {
            fallback.add(new ServiceField("username_or_email", "اسم المستخدم أو البريد المسجل", "text", "user@example.com", true));
        } else {
            fallback.add(new ServiceField("imei", "رقم IMEI أو السيريال (Serial Number)", "text", "أدخل 15 رقم IMEI أو السيريال", true));
        }
        return fallback;
    }

    private void openOrderDialog(GsmService service) {
        View dialogView = LayoutInflater.from(this).inflate(R.layout.dialog_order_service, null);
        AlertDialog dialog = new AlertDialog.Builder(this).setView(dialogView).create();

        TextView tvCat = dialogView.findViewById(R.id.tvDialogCategoryBadge);
        TextView tvTitle = dialogView.findViewById(R.id.tvDialogServiceTitle);
        TextView tvDesc = dialogView.findViewById(R.id.tvDialogServiceDesc);
        TextView tvPrice = dialogView.findViewById(R.id.tvDialogPriceInfo);
        TextView tvBal = dialogView.findViewById(R.id.tvDialogBalanceInfo);
        LinearLayout container = dialogView.findViewById(R.id.layoutDynamicOrderFields);
        View btnBack = dialogView.findViewById(R.id.btnOrderDialogBack);
        Button btnCancel = dialogView.findViewById(R.id.btnCancelOrderDialog);
        Button btnConfirm = dialogView.findViewById(R.id.btnConfirmOrderDialog);

        tvCat.setText(service.category != null && !service.category.isEmpty() ? service.category : "GSM");
        tvTitle.setText(service.name);
        tvDesc.setText(service.deliveryTime != null && !service.deliveryTime.isEmpty() ? service.deliveryTime : "Instant");
        tvPrice.setText(String.format(Locale.US, "$%.2f", service.price));
        tvBal.setText(String.format(Locale.US, "رصيدك: $%.2f", userProfile.credits));

        List<ServiceField> fields = resolveEffectiveFields(service);
        Map<ServiceField, EditText> fieldInputs = new LinkedHashMap<>();

        for (ServiceField f : fields) {
            TextView lbl = new TextView(this);
            lbl.setText(f.label + (f.required ? " *" : ""));
            lbl.setTextColor(ContextCompat.getColor(this, R.color.text_primary));
            lbl.setTextSize(12);
            LinearLayout.LayoutParams lblLp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            lblLp.topMargin = dpToPx(8);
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

        btnBack.setOnClickListener(v -> dialog.dismiss());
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
                        if (resMsg != null && resMsg.startsWith("failed:")) {
                            String reason = resMsg.substring("failed:".length()).trim();
                            String refundNote = service.price > 0
                                    ? "\n\nتم إعادة مبلغ $" + String.format(Locale.US, "%.2f", service.price) + " إلى رصيدك تلقائياً."
                                    : "";
                            new AlertDialog.Builder(this)
                                    .setTitle("تعذر تنفيذ الطلب")
                                    .setMessage(reason + refundNote)
                                    .setPositiveButton("حسناً", null)
                                    .show();
                        } else {
                            Toast.makeText(this, "تم إرسال الطلب (" + resMsg + ")", Toast.LENGTH_LONG).show();
                        }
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
