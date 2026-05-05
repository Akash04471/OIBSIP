<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Oasis Exam Portal</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/static/css/main.css">
</head>
<body class="auth-page">
    <div class="auth-container">
        <div class="glass-card auth-form">
            <div class="logo" style="margin-bottom: 2rem; text-align: center;">OASIS EXAM</div>
            <h1 style="font-size: 1.5rem; margin-bottom: 1rem;">Welcome Back</h1>
            <p style="color: var(--text-muted); margin-bottom: 2rem;">Please enter your credentials to access the portal.</p>
            
            <c:if test="${not empty error}">
                <div style="background: rgba(239, 68, 68, 0.1); border: 1px solid var(--danger); color: var(--danger); padding: 0.75rem; border-radius: 0.5rem; margin-bottom: 1.5rem; font-size: 0.875rem;">
                    ${error}
                </div>
            </c:if>

            <form action="${pageContext.request.contextPath}/login" method="POST">
                <input type="hidden" name="csrfToken" value="${sessionScope.csrfToken}">
                <div class="form-group">
                    <label for="userId">Student ID</label>
                    <input type="text" id="userId" name="userId" class="form-control" placeholder="stu01" required>
                </div>
                <div class="form-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" class="form-control" placeholder="••••••••" required>
                </div>
                <button type="submit" class="btn btn-primary btn-block">Sign In</button>
            </form>
            
            <div style="margin-top: 2rem; text-align: center; font-size: 0.875rem; color: var(--text-muted);">
                Demo: stu01 / Test@1234
            </div>
        </div>
    </div>
</body>
</html>
