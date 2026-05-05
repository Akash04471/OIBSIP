package com.exam.util;

import jakarta.servlet.*;
import jakarta.servlet.annotation.WebFilter;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.util.UUID;

/**
 * Security filter for session management, CSRF protection, and Cache-Control.
 */
@WebFilter("/*")
public class SecurityFilter implements Filter {

    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) 
            throws IOException, ServletException {
        
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse res = (HttpServletResponse) response;
        String path = req.getServletPath();

        // 1. Cache Control
        res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        res.setHeader("Pragma", "no-cache");
        res.setDateHeader("Expires", 0);

        // 2. CSRF Token initialization
        HttpSession session = req.getSession(true);
        if (session.getAttribute("csrfToken") == null) {
            session.setAttribute("csrfToken", UUID.randomUUID().toString());
        }

        // 3. CSRF Validation on POST
        if ("POST".equalsIgnoreCase(req.getMethod())) {
            String tokenInSession = (String) session.getAttribute("csrfToken");
            String tokenInRequest = req.getParameter("csrfToken");
            if (tokenInRequest == null || !tokenInRequest.equals(tokenInSession)) {
                res.sendError(HttpServletResponse.SC_FORBIDDEN, "CSRF token missing or invalid");
                return;
            }
        }

        // 4. Session & Role Auth
        boolean loggedIn = session.getAttribute("user") != null;
        boolean authPath = path.equals("/login") || path.startsWith("/static/") || path.equals("/logout");

        if (!loggedIn && !authPath) {
            res.sendRedirect(req.getContextPath() + "/login");
            return;
        }

        if (loggedIn && path.equals("/login")) {
            res.sendRedirect(req.getContextPath() + "/profile");
            return;
        }

        chain.doFilter(request, response);
    }
}
