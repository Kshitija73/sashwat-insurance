package com.sashwat.insurance.controller;

import com.sashwat.insurance.model.Policy;
import com.sashwat.insurance.model.User;
import com.sashwat.insurance.service.PolicyService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/policies")
@RequiredArgsConstructor
public class PolicyController {

    private final PolicyService policyService;

    @GetMapping("/user")
    public ResponseEntity<List<Policy>> getUserPolicies(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(policyService.getUserPolicies(user));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Policy> getPolicyById(@PathVariable Long id) {
        return ResponseEntity.ok(policyService.getPolicyById(id));
    }
}
