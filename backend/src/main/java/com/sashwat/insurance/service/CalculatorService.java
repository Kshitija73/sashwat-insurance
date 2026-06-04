package com.sashwat.insurance.service;

import com.sashwat.insurance.dto.PremiumCalculationRequest;
import com.sashwat.insurance.dto.PremiumCalculationResponse;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class CalculatorService {

    public PremiumCalculationResponse calculatePremium(PremiumCalculationRequest request) {
        // Base premium calculation logic
        BigDecimal baseRate = getBaseRate(request.getProductType());
        BigDecimal ageFactor = calculateAgeFactor(request.getAge());
        BigDecimal smokerFactor = request.getSmoker() ? BigDecimal.valueOf(1.5) : BigDecimal.ONE;
        BigDecimal genderFactor = "FEMALE".equals(request.getGender()) ? BigDecimal.valueOf(0.9) : BigDecimal.ONE;
        
        // Calculate annual premium
        BigDecimal annualPremium = request.getCoverageAmount()
                .multiply(baseRate)
                .multiply(ageFactor)
                .multiply(smokerFactor)
                .multiply(genderFactor)
                .divide(BigDecimal.valueOf(1000), 2, RoundingMode.HALF_UP);

        // Calculate monthly premium
        BigDecimal monthlyPremium = annualPremium
                .divide(BigDecimal.valueOf(12), 2, RoundingMode.HALF_UP);

        // Calculate total premium
        BigDecimal totalPremium = annualPremium
                .multiply(BigDecimal.valueOf(request.getPolicyTerm()));

        return new PremiumCalculationResponse(
                request.getAge(),
                request.getCoverageAmount(),
                request.getPolicyTerm(),
                request.getProductType(),
                request.getSmoker(),
                request.getGender(),
                monthlyPremium,
                annualPremium,
                totalPremium
        );
    }

    private BigDecimal getBaseRate(String productType) {
        return switch (productType) {
            case "TERM" -> BigDecimal.valueOf(0.5);
            case "WHOLE_LIFE" -> BigDecimal.valueOf(1.2);
            case "ENDOWMENT" -> BigDecimal.valueOf(1.5);
            case "ULIP" -> BigDecimal.valueOf(1.8);
            default -> BigDecimal.ONE;
        };
    }

    private BigDecimal calculateAgeFactor(Integer age) {
        if (age < 25) return BigDecimal.valueOf(0.8);
        if (age < 35) return BigDecimal.valueOf(1.0);
        if (age < 45) return BigDecimal.valueOf(1.3);
        if (age < 55) return BigDecimal.valueOf(1.7);
        return BigDecimal.valueOf(2.2);
    }
}
