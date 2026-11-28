package com.gsmelite.hub.adapter;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.BaseAdapter;
import android.widget.Button;
import android.widget.TextView;

import com.gsmelite.hub.R;
import com.gsmelite.hub.model.GsmService;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

public class ServiceListAdapter extends BaseAdapter {

    public interface OnOrderClickListener {
        void onOrderClick(GsmService service);
    }

    private final LayoutInflater inflater;
    private final OnOrderClickListener listener;
    private final List<GsmService> items = new ArrayList<>();

    public ServiceListAdapter(Context context, OnOrderClickListener listener) {
        this.inflater = LayoutInflater.from(context);
        this.listener = listener;
    }

    public void setItems(List<GsmService> newItems) {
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
    public GsmService getItem(int position) {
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
            convertView = inflater.inflate(R.layout.item_service, parent, false);
            holder = new ViewHolder(convertView);
            convertView.setTag(holder);
        } else {
            holder = (ViewHolder) convertView.getTag();
        }

        GsmService s = items.get(position);
        holder.tvCategory.setText(s.category != null && !s.category.isEmpty() ? s.category : "GSM");
        holder.tvDelivery.setText(s.deliveryTime != null && !s.deliveryTime.isEmpty() ? s.deliveryTime : "Instant");
        holder.tvPrice.setText(String.format(Locale.US, "$%.2f", s.price));
        holder.tvName.setText(s.name);

        String meta = s.description != null && !s.description.isEmpty()
                ? s.description
                : (s.groupName != null && !s.groupName.isEmpty() ? s.groupName : "خدمة فورية عبر السيرفر");
        holder.tvMeta.setText(meta);

        int fieldsCount = s.customFields != null ? s.customFields.size() : 0;
        holder.tvHint.setText(fieldsCount > 0 ? ("الحقول المطلوبة: " + fieldsCount) : "يتطلب IMEI / SN");

        holder.btnOrder.setOnClickListener(v -> {
            if (listener != null) listener.onOrderClick(s);
        });
        convertView.setOnClickListener(v -> {
            if (listener != null) listener.onOrderClick(s);
        });

        return convertView;
    }

    static class ViewHolder {
        final TextView tvCategory;
        final TextView tvDelivery;
        final TextView tvPrice;
        final TextView tvName;
        final TextView tvMeta;
        final TextView tvHint;
        final Button btnOrder;

        ViewHolder(View v) {
            tvCategory = v.findViewById(R.id.tvServiceCategory);
            tvDelivery = v.findViewById(R.id.tvServiceDelivery);
            tvPrice = v.findViewById(R.id.tvServicePrice);
            tvName = v.findViewById(R.id.tvServiceName);
            tvMeta = v.findViewById(R.id.tvServiceMeta);
            tvHint = v.findViewById(R.id.tvServiceTemplateHint);
            btnOrder = v.findViewById(R.id.btnOrderService);
        }
    }
}
