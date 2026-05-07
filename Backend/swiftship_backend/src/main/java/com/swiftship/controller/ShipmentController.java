package com.swiftship.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.swiftship.config.JwtUtil;
import com.swiftship.entity.Shipment;
import com.swiftship.service.ShipmentService;

import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/shipment")
@CrossOrigin("*")
public class ShipmentController {
	
	@Autowired
	ShipmentService shipmentService;
	
	@PostMapping("/create")
	public Shipment createShipment(
	        @RequestBody Shipment shipment,
	        HttpServletRequest request) {

	    String token = request.getHeader("Authorization").substring(7);
	    String email = JwtUtil.extractUsername(token);

	    return shipmentService.createShipment(shipment, email);
	}
	
	
	@GetMapping("/{trackingId}")
	public Shipment getShipment(@PathVariable String trackingId) {
		return shipmentService.getShipmentByTrackingId(trackingId);
	}

	
	@PutMapping("/update")
	public Shipment updateStatus(@RequestParam String trackingId,
	                             @RequestParam String status,
	                             @RequestParam String location,
	                             @RequestParam Double latitude,
	                             @RequestParam Double longitude
	                             
			) {

	    return shipmentService.updateStatus(trackingId, status, location,latitude,longitude);
	}
	
	@GetMapping("/all")
	public List<Shipment> getAllShipments() {
	    return shipmentService.getAllShipments();
	}
	
	@GetMapping("/my")
	public List<Shipment> getMyShipments(HttpServletRequest request) {

	    String authHeader = request.getHeader("Authorization");

	    if (authHeader == null || !authHeader.startsWith("Bearer ")) {
	        throw new RuntimeException("Missing or invalid token");
	    }

	    String token = authHeader.substring(7);
	    String email = JwtUtil.extractUsername(token);

	    return shipmentService.getShipmentsByUser(email);
	}
	
	@DeleteMapping("/delete/{trackingId}")
	public String deleteShipment(@PathVariable String trackingId) {
	    shipmentService.deleteShipment(trackingId);
	    return "Shipment deleted successfully";
	}
}
