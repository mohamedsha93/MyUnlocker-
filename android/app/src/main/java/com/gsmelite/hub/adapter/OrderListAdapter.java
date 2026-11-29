package com.gsmelite.hub.adapter;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import androidx.core.content.ContextCompat;

import com.gsmelite.hub.R;
import com.gsmelite.hub.model.GsmOrder;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class OrderListAdapter extends BaseAdapter {

    private final Context context;
    private final LayoutInflater inflater;
    private final List<GsmOrder> items = new ArrayList<>();

    public OrderListAdapter(Context context) {
        this.context = context;
        this.inflater = LayoutInflater.from(context);
    }

    public void setItems(List<GsmOrder> newItems) {
        items.clear();
        if (newItems != null) {
            items.addAll(newItems);
        }
        notifyDataSetChanged();
    }

    @Override
    public int getCount() {
        return items.size();
    }

    @Override
    public GsmOrder getItem(int position) {
        return items.get(position);
    }

    @Override
    public long getItemId(int position) {
        return position;
    }

    @Override
    public View getView(int position, View convertView, ViewGroup parent) {
        ViewHolder holder;
        if (convertView == null) {
            convertView = inflater.inflate(R.layout.item_order, parent, false);
            holder = new ViewHolder(convertView);
            convertView.setTag(holder);
        } else {
            holder = (ViewHolder) convertView.getTag();
        }

        GsmOrder o = items.get(position);
        holder.tvServiceName.setText(o.serviceName);
        holder.tvIdentifier.setText("البيانات: " + (o.imei != null && !o.imei.isEmpty() ? o.imei : "-"));
        holder.tvCost.setText(String.format(Locale.US, "$%.2f", o.cost));
        holder.tvDate.setText(o.createdAt);

        String status = o.status != null ? o.status.toLowerCase(Locale.ROOT) : "pending";
        applyStatusBadge(holder.tvStatus, status);

        if (o.result != null && !o.result.trim().isEmpty()) {
            holder.layoutResult.setVisibility(View.VISIBLE);
            holder.tvResult.setText(o.result);
            holder.btnCopy.setOnClickListener(v -> {
                ClipboardManager cm = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) {
                    cm.setPrimaryClip(ClipData.newPlainText("Order Result", o.result));
                    Toast.makeText(context, "تم نسخ النتيجة", Toast.LENGTH_SHORT).show();
                }
            });
        } else {
            holder.layoutResult.setVisibility(View.GONE);
        }

        return convertView;
    }

    private void applyStatusBadge(TextView badge, String status) {
        switch (status) {
            case "completed":
                badge.setText("مكتمل");
                badge.setBackgroundColor(ContextCompat.getColor(context, R.color.status_completed_bg));
                badge.setTextColor(ContextCompat.getColor(context, R.color.status_completed_fg));
                break;
            case "processing":
                badge.setText("تحت المعالجة");
                badge.setBackgroundColor(ContextCompat.getColor(context, R.color.status_processing_bg));
                badge.setTextColor(ContextCompat.getColor(context, R.color.status_processing_fg));
                break;
            case "failed":
                badge.setText("فشل");
                badge.setBackgroundColor(ContextCompat.getColor(context, R.color.status_failed_bg));
                badge.setTextColor(ContextCompat.getColor(context, R.color.status_failed_fg));
                break;
            default:
                badge.setText("معلق");
                badge.setBackgroundColor(ContextCompat.getColor(context, R.color.status_pending_bg));
                badge.setTextColor(ContextCompat.getColor(context, R.color.status_pending_fg));
                break;
        }
    }

    static class ViewHolder {
        final TextView tvStatus;
        final TextView tvDate;
        final TextView tvCost;
        final TextView tvServiceName;
        final TextView tvIdentifier;
        final LinearLayout layoutResult;
        final TextView tvResult;
        final Button btnCopy;

        ViewHolder(View v) {
            tvStatus = v.findViewById(R.id.tvOrderStatus);
            tvDate = v.findViewById(R.id.tvOrderDate);
            tvCost = v.findViewById(R.id.tvOrderCost);
            tvServiceName = v.findViewById(R.id.tvOrderServiceName);
            tvIdentifier = v.findViewById(R.id.tvOrderIdentifier);
            layoutResult = v.findViewById(R.id.layoutOrderResult);
            tvResult = v.findViewById(R.id.tvOrderResult);
            btnCopy = v.findViewById(R.id.btnCopyResult);
        }
    }
}
