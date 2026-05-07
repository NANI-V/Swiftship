package com.swiftship.service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendStatusUpdateEmail(String to, String name,String trackingId, String status, String location) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("📦 Shipment Update - SwiftShip");

        message.setText(
        		"Hello " + name + ",\n\n" +
        		        "Your shipment has been updated.\n\n" +
        		        "Tracking ID: " + trackingId + "\n" +
        		        "Status: " + status + "\n" +
        		        "Location: " + location + "\n\n" +
        		        "Track here: http://localhost:5173/track?id=" + trackingId + "\n\n" +
        		        "Thanks for choosing SwiftShip 🚚\n"
              
        );

        mailSender.send(message);
    }
    
    public void sendBookingEmail(String to, String name, String trackingId,
            String source, String destination, LocalDateTime eta) {

SimpleMailMessage message = new SimpleMailMessage();

message.setTo(to);
message.setSubject("📦 Shipment Booked Successfully - SwiftShip");

message.setText(
"Hello " + name + ",\n\n" +
"Your shipment has been successfully booked 🎉\n\n" +
"Tracking ID: " + trackingId + "\n" +
"From: " + source + "\n" +
"To: " + destination + "\n" +
"Estimated Delivery: " + eta.toLocalDate() + "\n\n" +
"Track here: http://localhost:5173/track?id=" + trackingId + "\n\n" +
"Thanks for choosing SwiftShip 🚚"
);

mailSender.send(message);
}
}