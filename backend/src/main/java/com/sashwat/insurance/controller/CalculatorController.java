package com.sashwat.insurance.controller;

import com.sashwat.insurance.dto.PremiumCalculationRequest;
import com.sashwat.insurance.dto.PremiumCalculationResponse;
import com.sashwat.insurance.service.CalculatorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/calculator")
@RequiredArgsConstructor
public class CalculatorController {

    private final CalculatorService calculatorService;

    @PostMapping("/premium")
    public ResponseEntity<PremiumCalculationResponse> calculatePremium(
            @Valid @RequestBody PremiumCalculationRequest request) {
        return ResponseEntity.ok(calculatorService.calculatePremium(request));
    }
}
