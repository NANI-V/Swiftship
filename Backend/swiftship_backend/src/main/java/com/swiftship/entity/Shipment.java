package com.swiftship.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor

public class Shipment {
	
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long shipmentId;
	
	private String trackingId;
	
	private String senderName;
	
	private String receiverName;
	
	private String source;
	
	private String destination;
	
	private String status;
	
	private LocalDateTime createdAt;
	
	private String userEmail;
	
	private Double weight;
	private String shippingType; // EXPRESS or STANDARD
	private Double cost; // optional but powerful
	
	private LocalDateTime estimatedDelivery;

}
