

package com.swiftship.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.swiftship.entity.Shipment;

public interface ShipmentRepository extends JpaRepository<Shipment,Long>
{

	Shipment findByTrackingId(String trackingId);
	
	List<Shipment> findByUserEmail(String userEmail);
	
}
