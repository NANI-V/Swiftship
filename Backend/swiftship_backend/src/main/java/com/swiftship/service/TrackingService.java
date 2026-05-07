package com.swiftship.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.swiftship.entity.Tracking;
import com.swiftship.repository.TrackingRepository;

@Service
public class TrackingService {
	
	  @Autowired
	    private TrackingRepository trackingRepository;

	    public Tracking addTracking(String trackingId, String status, String location,
                Double latitude, Double longitude ) {
	        Tracking tracking = new Tracking();
	        tracking.setTrackingId(trackingId);
	        tracking.setStatus(status);
	        tracking.setLocation(location);
	        tracking.setTimestamp(LocalDateTime.now());
	        tracking.setLatitude(latitude);
	        tracking.setLongitude(longitude);

	        return trackingRepository.save(tracking);
	    }

	    public List<Tracking> getTrackingHistory(String trackingId) {
	        return trackingRepository.findByTrackingId(trackingId);
	    }

}
