package com.example.demo.service;

import com.example.demo.dto.ReservationRequest;
import com.example.demo.dto.ReservationResponse;
import com.example.demo.model.Reservation;
import com.example.demo.repository.ReservationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class ReservationService {

    @Autowired
    private ReservationRepository reservationRepository;

    // Book Ticket
    public ReservationResponse book(ReservationRequest request, String username) {
        Reservation reservation = new Reservation();
        reservation.setPassengerName(request.getPassengerName());
        reservation.setTrainNumber(request.getTrainNumber());
        reservation.setTrainName(request.getTrainName());
        reservation.setClassType(request.getClassType());
        reservation.setFromStation(request.getFromStation());
        reservation.setToStation(request.getToStation());
        reservation.setJourneyDate(request.getJourneyDate());

        String pnr = UUID.randomUUID().toString().substring(0, 8);

        reservation.setPnr(pnr);
        reservation.setUsername(username);

        Reservation saved = reservationRepository.save(reservation);
        return toResponse(saved);
    }

    // Get by PNR
    public Reservation getByPnr(String pnr, String username) {
        Reservation res = reservationRepository.findByPnr(pnr)
                .orElseThrow(() -> new RuntimeException("Not found"));

        if (!res.getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized access");
        }

        return res;
    }

    // Cancel
    public String cancel(String pnr, String username) {
        Reservation res = reservationRepository.findByPnr(pnr)
                .orElseThrow(() -> new RuntimeException("Reservation not found"));

        if (!res.getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized access");
        }

        reservationRepository.delete(res);
        return "Ticket cancelled successfully";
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