package com.sashwat.insurance.service;

import com.sashwat.insurance.model.Lead;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendLeadNotification(Lead lead) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo("info@sashwatinsurance.com");
            message.setSubject("New Lead: " + lead.getName());
            message.setText(
                    "New lead received:\n\n" +
                    "Name: " + lead.getName() + "\n" +
                    "Email: " + lead.getEmail() + "\n" +
                    "Phone: " + lead.getPhone() + "\n" +
                    "Product Interest: " + lead.getProductInterest() + "\n" +
                    "Message: " + lead.getMessage()
            );
            mailSender.send(message);
            log.info("Lead notification email sent for: {}", lead.getEmail());
        } catch (Exception e) {
            log.error("Failed to send lead notification email", e);
        }
    }
}
