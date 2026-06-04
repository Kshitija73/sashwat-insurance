package com.sashwat.insurance.repository;

import com.sashwat.insurance.model.Policy;
import com.sashwat.insurance.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PolicyRepository extends JpaRepository<Policy, Long> {
    List<Policy> findByUser(User user);
    Optional<Policy> findByPolicyNumber(String policyNumber);
}
