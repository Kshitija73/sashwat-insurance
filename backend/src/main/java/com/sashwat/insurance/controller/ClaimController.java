package com.sashwat.insurance.controller;

import com.sashwat.insurance.model.Claim;
import com.sashwat.insurance.model.User;
import com.sashwat.insurance.service.ClaimService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/claims")
@RequiredArgsConstructor
public class ClaimController {

    private final ClaimService claimService;

    @GetMapping("/user")
    public ResponseEntity<List<Claim>> getUserClaims(@AuthenticationPrincipal User user) {
        return ResponseEntity.ok(claimService.getUserClaims(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Claim> getClaimById(@PathVariable Long id) {
        return ResponseEntity.ok(claimService.getClaimById(id));
    }
}
