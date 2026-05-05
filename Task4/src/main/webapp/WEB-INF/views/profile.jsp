<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Profile - Oasis Exam Portal</title>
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

    <div class="container">
        <div style="display: grid; grid-template-columns: 300px 1fr; gap: 2rem; align-items: start;">
            <div class="glass-card" style="text-align: center;">
                <div style="width: 80px; height: 80px; background: var(--primary); border-radius: 50%; margin: 0 auto 1rem; display: flex; align-items: center; justify-content: center; font-size: 2rem; font-weight: 700;">
                    ${user.name.substring(0,1)}
                </div>
                <h3>${user.name}</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Student ID: ${user.id}</p>
                <a href="${pageContext.request.contextPath}/exam" class="btn btn-primary btn-block">Start Examination</a>
            </div>

            <div style="display: flex; flex-direction: column; gap: 2rem;">
                <!-- Profile Section -->
                <div class="glass-card">
                    <h2 style="margin-bottom: 1.5rem;">Profile Settings</h2>
                    <form id="profileForm" class="ajax-form">
                        <input type="hidden" name="action" value="updateProfile">
                        <input type="hidden" name="csrfToken" value="${sessionScope.csrfToken}">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label>Full Name</label>
                                <input type="text" name="name" class="form-control" value="${user.name}" required>
                            </div>
                            <div class="form-group">
                                <label>Email Address</label>
                                <input type="email" name="email" class="form-control" value="${user.email}" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label>Phone Number</label>
                            <input type="tel" name="phone" class="form-control" value="${user.phone}">
                        </div>
                        <button type="submit" class="btn btn-primary">Update Profile</button>
                    </form>
                </div>

                <!-- Password Section -->
                <div class="glass-card">
                    <h2 style="margin-bottom: 1.5rem;">Change Password</h2>
                    <form id="passwordForm" class="ajax-form">
                        <input type="hidden" name="action" value="changePassword">
                        <input type="hidden" name="csrfToken" value="${sessionScope.csrfToken}">
                        <div class="form-group">
                            <label>Current Password</label>
                            <input type="password" name="currentPassword" class="form-control" required>
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label>New Password</label>
                                <input type="password" name="newPassword" class="form-control" required>
                            </div>
                            <div class="form-group">
                                <label>Confirm New Password</label>
                                <input type="password" name="confirmPassword" class="form-control" required>
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary">Update Password</button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <div id="toast-container"></div>

    <script src="${pageContext.request.contextPath}/static/js/profile.js"></script>
</body>
</html>
