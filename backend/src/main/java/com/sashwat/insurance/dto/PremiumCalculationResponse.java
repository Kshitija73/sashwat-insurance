package com.sashwat.insurance.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
public class PremiumCalculationResponse {
    private Integer age;
    private BigDecimal coverageAmount;
    private Integer policyTerm;
    private String productType;
    private Boolean smoker;
    private String gender;
    private BigDecimal monthlyPremium;
    private BigDecimal annualPremium;
    private BigDecimal totalPremium;
}
