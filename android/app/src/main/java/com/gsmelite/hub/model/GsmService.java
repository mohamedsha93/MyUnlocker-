package com.gsmelite.hub.model;

import java.util.ArrayList;
import java.util.List;

public class GsmService {
    public String id = "";
    public String apiId = "";
    public String name = "";
    public String description = "";
    public double price = 0.0;
    public String category = "IMEI";
    public String groupName = "";
    public String deliveryTime = "";
    public String provider = "manual";
    public String status = "active";
    public List<ServiceField> customFields = new ArrayList<>();
}
