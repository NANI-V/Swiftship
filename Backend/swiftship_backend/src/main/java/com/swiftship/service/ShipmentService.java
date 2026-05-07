package com.swiftship.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import com.swiftship.entity.Shipment;
import com.swiftship.entity.User;
import com.swiftship.repository.ShipmentRepository;
import com.swiftship.repository.UserRepository;

@Service
public class ShipmentService {
	
	@Autowired
	private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private ShipmentRepository shipmentRepository;

    @Autowired
    private TrackingService trackingService;
    
    @Autowired
    private EmailService emailService;
    
    @Autowired
    private UserRepository userRepository;

    // ✅ CREATE SHIPMENT
    public Shipment createShipment(Shipment shipment,String userEmail) {

        
        shipment.setStatus("BOOKED");
        shipment.setCreatedAt(LocalDateTime.now());
      // pass from controller
        
        shipment.setUserEmail(userEmail); // 🔥 REQUIRED

        // ✅ VALIDATION
        if (shipment.getWeight() <= 0) {
            throw new RuntimeException("Weight must be greater than 0");
        }

        // ✅ COST LOGIC
        double base = shipment.getWeight() * 50;

        if ("EXPRESS".equalsIgnoreCase(shipment.getShippingType())) {
            shipment.setCost(base * 2);
        } else {
            shipment.setCost(base);
        }

        // ✅ ETA
        if ("EXPRESS".equalsIgnoreCase(shipment.getShippingType())) {
            shipment.setEstimatedDelivery(LocalDateTime.now().plusDays(2));
        } else {
            shipment.setEstimatedDelivery(LocalDateTime.now().plusDays(5));
        }

        Shipment saved = shipmentRepository.save(shipment);
        
     // ✅ Generate clean tracking ID
        String trackingId = String.format(
            "SWIFT%010d",
            saved.getShipmentId()
        );

        saved.setTrackingId(trackingId);

        // save again
        shipmentRepository.save(saved);
        
     // 🔥 SEND REAL-TIME UPDATE TO ADMIN
        messagingTemplate.convertAndSend("/topic/orders", saved);
        
     // 🔥 SEND BOOKING EMAIL
        try {

        	User user = userRepository.findByEmail(userEmail);

        	String name = (user != null && user.getName() != null)
        	        ? user.getName()
        	        : "Customer";

            emailService.sendBookingEmail(
                    shipment.getUserEmail(),
                    name,
                    saved.getTrackingId(),
                    shipment.getSource(),
                    shipment.getDestination(),
                    shipment.getEstimatedDelivery()
            );

        } catch (Exception e) {
            System.out.println("Booking email failed: " + e.getMessage());
        }
        

        trackingService.addTracking(
            saved.getTrackingId(),
            "BOOKED",
            shipment.getSource(),
            null,null
        );

        return saved;
    }
    
    List<String> flow = List.of(
    	    "BOOKED",
    	    "DISPATCHED",
    	    "IN_TRANSIT",
    	    "OUT_FOR_DELIVERY",
    	    "DELIVERED"
    	);
    
    public List<Shipment> getShipmentsByUser(String email) {
        return shipmentRepository.findByUserEmail(email);
    }
    

    // ✅ GET SHIPMENT BY TRACKING ID
    public Shipment getShipmentByTrackingId(String trackingId) {

        Shipment shipment = shipmentRepository.findByTrackingId(trackingId);

        if (shipment == null) {
            throw new RuntimeException("Invalid Tracking ID");
        }

        // 🔥 FIX OLD RECORDS
        if (shipment.getCost() == 0 || shipment.getCost() == null) {
            shipment.setCost(100.0);
        }

        if (shipment.getEstimatedDelivery() == null) {
            shipment.setEstimatedDelivery(LocalDateTime.now().plusDays(3));
        }

        return shipment;
    }

    
    // ✅ UPDATE SHIPMENT STATUS (ADMIN USE)
    public Shipment updateStatus(String trackingId, String status,
            String location, Double latitude, Double longitude) {

        Shipment shipment = shipmentRepository.findByTrackingId(trackingId);

        if (shipment == null) {
            throw new RuntimeException("Tracking ID not found: " + trackingId);
        }

        // 🔥 store old status (important)
        String oldStatus = shipment.getStatus();

        // update status
        shipment.setStatus(status);

        shipmentRepository.save(shipment);
        
        messagingTemplate.convertAndSend("/topic/orders", shipment);

        // add tracking
        trackingService.addTracking(trackingId, status, location, latitude, longitude);

        // ✅ SEND EMAIL ONLY IF STATUS CHANGED
        if (!oldStatus.equals(status)) {

        	User user = userRepository.findByEmail(shipment.getUserEmail());

        	String name = (user != null && user.getName() != null)
        	        ? user.getName()
        	        : "Customer";
            try {
                emailService.sendStatusUpdateEmail(
                        shipment.getUserEmail(),
                        name,
                        trackingId,
                        status,
                        location
                );
            } catch (Exception e) {
                System.out.println("Email failed: " + e.getMessage());
            }
        }
        return shipment;
    }
  
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }

    
    public void deleteShipment(String trackingId) {

        Shipment shipment = shipmentRepository.findByTrackingId(trackingId);

        if (shipment == null) {
            throw new RuntimeException("Shipment not found");
        }

        shipmentRepository.delete(shipment);
    }
	
}