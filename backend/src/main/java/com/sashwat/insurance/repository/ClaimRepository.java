package com.sashwat.insurance.repository;

import com.sashwat.insurance.model.Claim;
import com.sashwat.insurance.model.Policy;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ClaimRepository extends JpaRepository<Claim, Long> {
    List<Claim> findByPolicy_User_Id(Long userId);
    List<Claim> findByPolicy(Policy policy);
}
