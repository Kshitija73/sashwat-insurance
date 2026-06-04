package com.sashwat.insurance.service;

import com.sashwat.insurance.model.Policy;
import com.sashwat.insurance.model.User;
import com.sashwat.insurance.repository.PolicyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PolicyService {

    private final PolicyRepository policyRepository;

    public List<Policy> getUserPolicies(User user) {
        return policyRepository.findByUser(user);
    }

    public Policy getPolicyById(Long id) {
        return policyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Policy not found"));
    }
}
