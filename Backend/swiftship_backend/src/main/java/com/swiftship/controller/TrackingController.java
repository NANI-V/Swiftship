package com.swiftship.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.swiftship.entity.Tracking;
import com.swiftship.service.TrackingService;

@RestController
@RequestMapping("/tracking")
@CrossOrigin("*")
public class TrackingController {
	
	@Autowired
    private TrackingService trackingService;

    
    
    @PostMapping("/add")
    public Tracking addTracking(
            @RequestParam String trackingId,
            @RequestParam String status,
            @RequestParam String location,
            @RequestParam Double latitude,
            @RequestParam Double longitude
    ) {
        return trackingService.addTracking(
                trackingId, status, location, latitude, longitude
        );
    }

    @GetMapping("/{trackingId}")
    public List<Tracking> getHistory(@PathVariable String trackingId) {
        return trackingService.getTrackingHistory(trackingId);
    }

}
