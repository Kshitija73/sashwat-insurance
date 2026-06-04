package com.sashwat.insurance.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PremiumCalculationRequest {
    @NotNull
    private Integer age;

    @NotNull
    private BigDecimal coverageAmount;

    @NotNull
    private Integer policyTerm;

    @NotBlank
    private String productType;

    @NotNull
    private Boolean smoker;

    @NotBlank
    private String gender;
}
