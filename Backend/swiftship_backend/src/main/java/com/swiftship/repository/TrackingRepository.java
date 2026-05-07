package com.swiftship.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.swiftship.entity.Tracking;

public interface TrackingRepository extends JpaRepository<Tracking,Long>{

	List<Tracking> findByTrackingId(String trackingId);
}
