package com.sashwat.insurance.service;

import com.sashwat.insurance.model.Claim;
import com.sashwat.insurance.repository.ClaimRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClaimService {

    private final ClaimRepository claimRepository;

    public List<Claim> getUserClaims(Long userId) {
        return claimRepository.findByPolicy_User_Id(userId);
    }

    public Claim getClaimById(Long id) {
        return claimRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Claim not found"));
    }
}
