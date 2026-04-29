package com.example.demo.controller;

import com.example.demo.dto.ApiResponse;
import com.example.demo.dto.ReservationRequest;
import com.example.demo.dto.ReservationResponse;
import com.example.demo.model.Reservation;
import com.example.demo.service.ReservationService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/reservation")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    // Book Ticket
    @PostMapping("/book")
    public ReservationResponse book(@RequestBody ReservationRequest reservation) {
        return reservationService.book(reservation, getCurrentUsername());
    }

    // Get Reservation
    @GetMapping("/{pnr}")
    public ReservationResponse get(@PathVariable String pnr) {
        return toResponse(reservationService.getByPnr(pnr, getCurrentUsername()));
    }

    // Cancel
    @DeleteMapping("/{pnr}")
    public ApiResponse cancel(@PathVariable String pnr) {
        reservationService.cancel(pnr, getCurrentUsername());
        return new ApiResponse("Ticket cancelled", null);
    }

    private String getCurrentUsername() {
        return (String) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();
    }

    private ReservationResponse toResponse(Reservation reservation) {
        ReservationResponse response = new ReservationResponse();
        response.setPnr(reservation.getPnr());
        response.setPassengerName(reservation.getPassengerName());
        response.setTrainNumber(reservation.getTrainNumber());
        response.setTrainName(reservation.getTrainName());
        response.setClassType(reservation.getClassType());
        response.setFromStation(reservation.getFromStation());
        response.setToStation(reservation.getToStation());
        response.setJourneyDate(reservation.getJourneyDate());
        response.setUsername(reservation.getUsername());
        return response;
    }
}