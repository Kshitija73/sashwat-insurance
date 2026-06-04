package com.sashwat.insurance.service;

import com.sashwat.insurance.dto.LeadRequest;
import com.sashwat.insurance.model.Lead;
import com.sashwat.insurance.repository.LeadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class LeadService {

    private final LeadRepository leadRepository;
    private final EmailService emailService;

    public Lead createLead(LeadRequest request) {
        Lead lead = new Lead();
        lead.setName(request.getName());
        lead.setEmail(request.getEmail());
        lead.setPhone(request.getPhone());
        lead.setProductInterest(request.getProductInterest());
        lead.setMessage(request.getMessage());
        lead.setStatus(Lead.LeadStatus.NEW);

        Lead savedLead = leadRepository.save(lead);

        // Send email notification
        emailService.sendLeadNotification(savedLead);

        return savedLead;
    }
}
