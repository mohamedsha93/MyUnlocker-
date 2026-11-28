package com.gsmelite.hub.model;

public class ServiceField {
    public final String key;
    public final String label;
    public final String type;
    public final String placeholder;
    public final boolean required;

    public ServiceField(String key, String label, String type, String placeholder, boolean required) {
        this.key = key;
        this.label = label;
        this.type = type;
        this.placeholder = placeholder;
        this.required = required;
    }
}
