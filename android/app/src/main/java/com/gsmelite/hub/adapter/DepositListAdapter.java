package com.gsmelite.hub.adapter;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.TextView;

import androidx.core.content.ContextCompat;

import com.gsmelite.hub.R;
import com.gsmelite.hub.model.DepositRecord;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class DepositListAdapter extends BaseAdapter {

    private final Context context;
    private final LayoutInflater inflater;
    private final List<DepositRecord> items = new ArrayList<>();

    public DepositListAdapter(Context context) {
        this.context = context;
        this.inflater = LayoutInflater.from(context);
    }

    public void setItems(List<DepositRecord> newItems) {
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
    public DepositRecord getItem(int position) {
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
            convertView = inflater.inflate(R.layout.item_deposit, parent, false);
            holder = new ViewHolder(convertView);
            convertView.setTag(holder);
        } else {
            holder = (ViewHolder) convertView.getTag();
        }

        DepositRecord d = items.get(position);
        holder.tvAmount.setText(String.format(Locale.US, "+$%.2f", d.amount));
        holder.tvDate.setText(d.createdAt);

        String methodLabel = "تحويل محلي";
        if ("crypto".equals(d.method)) methodLabel = "عملات رقمية (USDT)";
        else if ("binance_pay".equals(d.method)) methodLabel = "Binance Pay";
        holder.tvMethod.setText(methodLabel);

        String status = d.status != null ? d.status.toLowerCase(Locale.ROOT) : "pending";
        if ("approved".equals(status)) {
            holder.tvStatus.setText("مقبول");
            holder.tvStatus.setBackgroundColor(ContextCompat.getColor(context, R.color.status_completed_bg));
            holder.tvStatus.setTextColor(ContextCompat.getColor(context, R.color.status_completed_fg));
        } else if ("rejected".equals(status)) {
            holder.tvStatus.setText("مرفوض");
            holder.tvStatus.setBackgroundColor(ContextCompat.getColor(context, R.color.status_failed_bg));
            holder.tvStatus.setTextColor(ContextCompat.getColor(context, R.color.status_failed_fg));
        } else {
            holder.tvStatus.setText("قيد المراجعة");
            holder.tvStatus.setBackgroundColor(ContextCompat.getColor(context, R.color.status_pending_bg));
            holder.tvStatus.setTextColor(ContextCompat.getColor(context, R.color.status_pending_fg));
        }

        if (d.paymentDetails != null && !d.paymentDetails.trim().isEmpty()) {
            holder.tvDetails.setVisibility(View.VISIBLE);
            holder.tvDetails.setText(d.paymentDetails);
        } else {
            holder.tvDetails.setVisibility(View.GONE);
        }

        return convertView;
    }

    static class ViewHolder {
        final TextView tvMethod;
        final TextView tvAmount;
        final TextView tvStatus;
        final TextView tvDate;
        final TextView tvDetails;

        ViewHolder(View v) {
            tvMethod = v.findViewById(R.id.tvDepositMethod);
            tvAmount = v.findViewById(R.id.tvDepositAmount);
            tvStatus = v.findViewById(R.id.tvDepositStatus);
            tvDate = v.findViewById(R.id.tvDepositDate);
            tvDetails = v.findViewById(R.id.tvDepositDetails);
        }
    }
}
