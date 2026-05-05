# 🎓 Oasis Online Examination System

A production-grade, secure, and highly responsive web-based examination portal built with **Java Jakarta EE 10**. Designed for robustness, security, and a premium user experience.

---

## 🚀 Key Features

### 🔐 Security & Authentication
- **Multi-Layered Security**: Role-based access control (RBAC) enforced via `SecurityFilter`.
- **CSRF Protection**: All state-changing operations (POST/AJAX) require a valid CSRF token.
- **Account Lockout**: Automated 15-minute lockout after 3 consecutive failed login attempts.
- **Cache Control**: Prevents back-button access to sensitive pages (Exam/Profile) after logout.
- **Password Hashing**: Industry-standard **BCrypt** (jBCrypt 0.4) for secure credential storage.

### ✍️ Advanced Examination Engine
- **Synchronized Timer**: Server-client synchronized countdown with visual warnings (Warning at 5m, Critical at 1m).
- **Auto-Submission**: Automated exam closure and scoring when the timer expires.
- **Real-time Persistence**: Answer selections and "Flag for Review" statuses are persisted via AJAX to prevent data loss.
- **Smart Navigator**: A visual question grid showing Answered, Flagged, and Unvisited states.

### 💎 Premium User Experience
- **Glassmorphism UI**: Modern aesthetic using depth, translucency, and vibrant gradients.
- **Responsive Design**: Fully adaptive layouts using modern CSS Flexbox and Grid.
- **Instant Feedback**: Smooth transitions and AJAX-based interactions for a "Single Page App" feel.

---

## 🛠 Tech Stack

- **Backend**: Java 17, Jakarta EE 10 (Servlets 6.0, JSP 3.1)
- **Frontend**: Vanilla ES6+ JavaScript, CSS3 (Custom Variables)
- **JSON Engine**: Jackson Databind 2.15
- **Build System**: Apache Maven 3.8+
- **Database**: In-Memory Thread-Safe DAO Architecture (Simulation)

---

## 📁 Project Structure

```text
Task4/
├── src/main/java/com/exam/
│   ├── controller/      # Servlet layer (Auth, Exam, Profile, Results)
│   ├── dao/             # Data Access Object (InMemory Database)
│   ├── model/           # POJOs & Data Transfer Objects
│   ├── service/         # Business Logic (Scoring, Security checks)
│   ├── util/            # Helpers (BCrypt, Security Filters)
│   └── exception/       # Custom Exception Handling
├── src/main/webapp/
│   ├── WEB-INF/views/   # Protected JSP pages
│   ├── static/          # CSS, JS, and Assets
│   └── index.jsp        # Entry point
└── pom.xml              # Maven dependencies & plugins
```

---

## 📋 Setup & Execution

### Prerequisites
- **JDK 17**
- **Apache Maven 3.8+**

### 1. Build the Project
```bash
mvn clean package
```

### 2. Run with Maven (Recommended)
This starts a Jetty 12 server on port **8081**:
```bash
mvn jetty:run
```
Access the portal at: **[http://localhost:8081/exam-system/](http://localhost:8081/exam-system/)**

### 3. Demo Credentials
| Role | ID | Password |
| :--- | :--- | :--- |
| **Student** | `stu01` | `Test@1234` |
| **Student** | `stu02` | `Test@5678` |

---

## 🧪 Verification & Testing

### Automated Tests
Run the JUnit 5 test suite covering Auth and Exam logic:
```bash
mvn test
```

### Manual Verification Checklist
- [ ] **Lockout**: Try 3 wrong passwords for `stu01`. Account should lock for 15 mins.
- [ ] **Timer**: Start an exam and wait. Check for auto-submit at 00:00.
- [ ] **CSRF**: Attempt a POST request without the `csrfToken` parameter; it should return 403 Forbidden.
- [ ] **Responsive**: Open the exam on a mobile-sized browser window.

---

## 📊 System Architecture

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant SecurityFilter
    participant Servlet
    participant ExamService
    participant InMemoryDB

    User->>Browser: Enters Credentials
    Browser->>SecurityFilter: POST /login (with CSRF)
    SecurityFilter->>Servlet: Validated
    Servlet->>ExamService: Authenticate
    ExamService->>InMemoryDB: Check User & Lockout
    InMemoryDB-->>User: Session Started
```

---
*Created for Oasis InfoByte - Java Development Internship Task 4.*
