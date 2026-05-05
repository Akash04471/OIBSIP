<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fmt" uri="jakarta.tags.fmt" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Result - Oasis Exam Portal</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/static/css/main.css">
</head>
<body>
    <nav>
        <div class="logo">OASIS EXAM</div>
        <div style="display: flex; gap: 1rem; align-items: center;">
            <span style="color: var(--text-muted)">Hi, ${user.name}</span>
            <a href="${pageContext.request.contextPath}/logout" class="btn" style="color: var(--danger)">Logout</a>
        </div>
    </nav>

    <div class="container" style="max-width: 600px;">
        <div class="glass-card" style="text-align: center;">
            <div style="width: 100px; height: 100px; background: rgba(34, 197, 94, 0.1); border: 2px solid var(--success); border-radius: 50%; margin: 0 auto 1.5rem; display: flex; align-items: center; justify-content: center; font-size: 3rem;">
                🎉
            </div>
            <h1 style="margin-bottom: 0.5rem;">Exam Completed!</h1>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Well done, ${user.name}. Here's your performance snapshot.</p>
            
            <div style="background: rgba(255,255,255,0.03); border-radius: 1rem; padding: 2rem; margin-bottom: 2rem;">
                <div style="font-size: 3rem; font-weight: 700; color: var(--primary); margin-bottom: 0.5rem;">
                    ${examResult.score} / ${examResult.totalMarks}
                </div>
                <div style="color: var(--text-muted); text-transform: uppercase; font-size: 0.75rem; letter-spacing: 0.1rem;">
                    Final Score
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; text-align: left; margin-bottom: 2rem;">
                <div class="glass-card" style="padding: 1rem;">
                    <div style="color: var(--text-muted); font-size: 0.75rem;">Attempted</div>
                    <div style="font-size: 1.25rem; font-weight: 600;">${examResult.attemptedQuestions} / ${examResult.totalQuestions}</div>
                </div>
                <div class="glass-card" style="padding: 1rem;">
                    <div style="color: var(--text-muted); font-size: 0.75rem;">Accuracy</div>
                    <div style="font-size: 1.25rem; font-weight: 600;">
                        <c:choose>
                            <c:when test="${examResult.attemptedQuestions > 0}">
                                <fmt:formatNumber value="${(examResult.correctAnswers / examResult.attemptedQuestions) * 100}" maxFractionDigits="1"/>%
                            </c:when>
                            <c:otherwise>0%</c:otherwise>
                        </c:choose>
                    </div>
                </div>
            </div>

            <a href="${pageContext.request.contextPath}/profile" class="btn btn-primary btn-block">Back to Dashboard</a>
        </div>
    </div>
</body>
</html>
