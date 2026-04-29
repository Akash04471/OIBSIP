package com.example.demo.controller;
import com.example.demo.config.JwtUtil;
import com.example.demo.dto.ApiResponse;
import com.example.demo.model.User;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class UserController {

    @Autowired
    private UserService userService;

    // Register API
    @PostMapping("/register")
    public ApiResponse register(@RequestBody User user) {
        userService.register(user);
        return new ApiResponse("User registered successfully", null);
    }

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ApiResponse login(@RequestBody User user) {
        User loggedIn = userService.login(user.getUsername(), user.getPassword());

        if (loggedIn != null) {
            String token = jwtUtil.generateToken(user.getUsername());
            return new ApiResponse("Login successful", token);
        } else {
            return new ApiResponse("Invalid credentials", null);
        }
    }
}
