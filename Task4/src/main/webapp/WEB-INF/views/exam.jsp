<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<%@ taglib prefix="c" uri="jakarta.tags.core" %>
<%@ taglib prefix="fn" uri="jakarta.tags.functions" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Examination - Oasis Portal</title>
    <link rel="stylesheet" href="${pageContext.request.contextPath}/static/css/main.css">
</head>
<body>
    <nav>
        <div class="logo">OASIS EXAM</div>
        <div id="timerDisplay" class="timer-box">00:00</div>
        <div style="color: var(--text-muted)">${user.name} | ${user.id}</div>
    </nav>

    <div class="container">
        <div class="exam-grid">
            <!-- Left: Question Area -->
            <div class="glass-card question-card">
                <c:forEach var="q" items="${examSession.questions}" varStatus="status">
                    <div id="q-container-${status.index}" class="q-content" style="${status.index == 0 ? '' : 'display:none'}">
                        <div style="display: flex; justify-content: space-between; margin-bottom: 1rem;">
                            <span style="color: var(--primary); font-weight: 600;">Question ${status.index + 1} of ${fn:length(examSession.questions)}</span>
                            <button onclick="toggleFlag(${q.id}, ${status.index})" id="flag-btn-${status.index}" class="btn" style="background: rgba(255,255,255,0.05); color: ${examSession.flaggedQuestions.contains(q.id) ? 'var(--warning)' : 'white'}">
                                ${examSession.flaggedQuestions.contains(q.id) ? '🚩 Flagged' : '🏳️ Flag for Review'}
                            </button>
                        </div>
                        <h2 style="margin-bottom: 2rem;">${fn:escapeXml(q.text)}</h2>
                        
                        <div class="options-list">
                            <c:forEach var="opt" items="${q.options}" varStatus="optStatus">
                                <label class="option-item ${examSession.answers.get(q.id) == optStatus.index ? 'selected' : ''}">
                                    <input type="radio" name="answer-${q.id}" value="${optStatus.index}" 
                                           ${examSession.answers.get(q.id) == optStatus.index ? 'checked' : ''}
                                           onchange="saveAnswer(${q.id}, ${optStatus.index}, ${status.index})">
                                    <span>${fn:escapeXml(opt)}</span>
                                </label>
                            </c:forEach>
                        </div>

                        <div style="margin-top: 3rem; display: flex; justify-content: space-between;">
                            <button onclick="navigate(${status.index - 1})" class="btn" style="background: var(--glass-bg)" ${status.first ? 'disabled' : ''}>← Previous</button>
                            <c:choose>
                                <c:when test="${status.last}">
                                    <button onclick="confirmSubmit()" class="btn btn-primary" style="background: var(--success)">Submit Final Exam</button>
                                </c:when>
                                <c:otherwise>
                                    <button onclick="navigate(${status.index + 1})" class="btn btn-primary">Next Question →</button>
                                </c:otherwise>
                            </c:choose>
                        </div>
                    </div>
                </c:forEach>
            </div>

            <!-- Right: Navigation Panel -->
            <div class="glass-card">
                <h3 style="margin-bottom: 1.5rem;">Navigator</h3>
                <div class="nav-panel" id="navPanel">
                    <c:forEach var="q" items="${examSession.questions}" varStatus="status">
                        <div id="nav-item-${status.index}" 
                             onclick="navigate(${status.index})" 
                             class="nav-item ${status.index == 0 ? 'current' : ''} 
                                    ${examSession.answers.containsKey(q.id) ? 'answered' : ''} 
                                    ${examSession.flaggedQuestions.contains(q.id) ? 'flagged' : ''}">
                            ${status.index + 1}
                        </div>
                    </c:forEach>
                </div>
                
                <div style="margin-top: 2rem; font-size: 0.75rem; color: var(--text-muted);">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <span style="width: 12px; height: 12px; background: var(--success); border-radius: 2px;"></span> Answered
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <span style="width: 12px; height: 12px; background: var(--warning); border-radius: 2px;"></span> Flagged
                    </div>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                        <span style="width: 12px; height: 12px; background: #334155; border-radius: 2px;"></span> Unanswered
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modals -->
    <div id="submitModal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:2000; align-items:center; justify-content:center;">
        <div class="glass-card" style="max-width: 400px; text-align: center;">
            <h2>Confirm Submission?</h2>
            <p style="margin: 1.5rem 0; color: var(--text-muted);">You still have time remaining. Are you sure you want to end the exam?</p>
            <div style="display:flex; gap:1rem;">
                <button onclick="document.getElementById('submitModal').style.display='none'" class="btn btn-block" style="background:var(--glass-bg)">Back</button>
                <button onclick="finalSubmit()" class="btn btn-primary btn-block">Yes, Submit</button>
            </div>
        </div>
    </div>

    <input type="hidden" id="csrfToken" value="${sessionScope.csrfToken}">
    <input type="hidden" id="startTime" value="${examSession.startTime}">
    <input type="hidden" id="duration" value="${examSession.durationMinutes}">

    <script src="${pageContext.request.contextPath}/static/js/exam.js"></script>
</body>
</html>
