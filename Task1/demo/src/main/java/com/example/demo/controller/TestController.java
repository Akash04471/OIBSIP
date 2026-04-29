package com.example.demo.controller;

import org.springframework.web.bind.annotation.*;

@RestController
public class TestController {

    @GetMapping("/secure")
    public String secure() {
        return "You accessed a protected API 🔐";
    }
}