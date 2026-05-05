package com.exam.controller;

import com.exam.exception.ExamClosedException;
import com.exam.model.ExamResult;
import com.exam.model.ExamSession;
import com.exam.model.User;
import com.exam.service.ExamService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@WebServlet("/exam")
public class ExamServlet extends HttpServlet {
    private final ExamService examService = new ExamService();
    private final ObjectMapper mapper = new ObjectMapper();

    @Override
    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        HttpSession session = req.getSession();
        ExamSession examSession = (ExamSession) session.getAttribute("examSession");

        if (examSession == null) {
            User user = (User) session.getAttribute("user");
            examSession = examService.startExam(user.getId());
            session.setAttribute("examSession", examSession);
        }

        if (examSession.isSubmitted()) {
            resp.sendRedirect(req.getContextPath() + "/result");
            return;
        }

        req.getRequestDispatcher("/WEB-INF/views/exam.jsp").forward(req, resp);
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        String action = req.getParameter("action");
        HttpSession session = req.getSession();
        ExamSession examSession = (ExamSession) session.getAttribute("examSession");

        if (examSession == null) {
            resp.sendError(HttpServletResponse.SC_BAD_REQUEST, "No active session");
            return;
        }

        Map<String, Object> result = new HashMap<>();
        resp.setContentType("application/json");

        try {
            if ("saveAnswer".equals(action)) {
                int qId = Integer.parseInt(req.getParameter("questionId"));
                int optIdx = Integer.parseInt(req.getParameter("optionIndex"));
                examService.saveAnswer(examSession, qId, optIdx);
                result.put("success", true);
            } else if ("toggleFlag".equals(action)) {
                int qId = Integer.parseInt(req.getParameter("questionId"));
                examService.toggleFlag(examSession, qId);
                result.put("success", true);
            } else if ("submit".equals(action)) {
                ExamResult examResult = examService.submitExam(examSession);
                session.setAttribute("examResult", examResult);
                result.put("success", true);
                result.put("redirect", req.getContextPath() + "/result");
            }
        } catch (ExamClosedException e) {
            result.put("success", false);
            result.put("message", e.getMessage());
        }

        mapper.writeValue(resp.getWriter(), result);
    }
}
