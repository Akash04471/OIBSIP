package com.exam.controller;

import com.exam.exception.AuthException;
import com.exam.exception.DuplicateEmailException;
import com.exam.model.User;
import com.exam.service.AuthService;
import com.exam.service.UserService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@WebServlet("/profile")
public class ProfileServlet extends HttpServlet {
    private final UserService userService = new UserService();
    private final AuthService authService = new AuthService();
    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        req.getRequestDispatcher("/WEB-INF/views/profile.jsp").forward(req, resp);
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String action = req.getParameter("action");
        User user = (User) req.getSession().getAttribute("user");

        Map<String, Object> result = new HashMap<>();
        resp.setContentType("application/json");

        try {
            if ("updateProfile".equals(action)) {
                String name = req.getParameter("name");
                String email = req.getParameter("email");
                String phone = req.getParameter("phone");
                userService.updateProfile(user.getId(), name, email, phone);
                result.put("success", true);
                result.put("message", "Profile updated successfully!");
            } else if ("changePassword".equals(action)) {
                String current = req.getParameter("currentPassword");
                String next = req.getParameter("newPassword");
                authService.changePassword(user.getId(), current, next);
                result.put("success", true);
                result.put("message", "Password changed successfully!");
            }
        } catch (DuplicateEmailException | AuthException e) {
            result.put("success", false);
            result.put("message", e.getMessage());
        }

        mapper.writeValue(resp.getWriter(), result);
    }
}
