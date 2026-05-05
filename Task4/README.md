# Oasis Online Examination System

A production-ready, secure, and responsive web-based examination portal built with Java Jakarta EE 10.

## 🚀 Features

- **Secure Authentication**: BCrypt password hashing and 15-minute account lockout after 3 failed attempts.
- **Dynamic Examination**: Shuffled MCQs, question navigator with status tracking (Answered/Flagged/Unanswered).
- **Real-time Persistence**: Every answer and flag is saved to the server via AJAX, preventing data loss on refresh.
- **Advanced Timer**: Synchronized server-client countdown with visual warnings and auto-submission on expiry.
- **Premium UI**: Glassmorphism design system, responsive Flex/Grid layouts, and smooth animations.
- **Security First**: CSRF protection on all POST requests, Cache-Control to prevent back-button access, and XSS prevention.

## 🛠 Tech Stack

- **Backend**: Java 17, Jakarta EE 10 (Servlets, JSP), JSTL 3.0
- **Security**: jBCrypt 0.4
- **JSON**: Jackson Databind
- **Frontend**: Vanilla JS (ES6+), Modern CSS (Flexbox/Grid)
- **Testing**: JUnit 5

## 📋 Setup & Execution

### Prerequisites
- JDK 17 or higher
- Apache Maven 3.8+
- Jakarta EE 10 compatible server (e.g., Apache Tomcat 10.1+, Glassfish 7+, Payara 6+)

### Build
```bash
mvn clean package
```
This generates `exam-system.war` in the `target` directory.

### Run
#### Option 1: Using Maven (Quick Start)
Run the following command to start the application directly on port **8081**:
```bash
mvn jetty:run
```
Access the application at `http://localhost:8081/exam-system/`.

#### Option 2: Using a Standalone Server
1. Deploy the `exam-system.war` to your application server (e.g., Tomcat 10.1+).
2. Configure your server to use port **8081**.
3. Access the application at `http://localhost:8081/exam-system/`.

### Demo Credentials
- **Student 1**: ID: `stu01` | Password: `Test@1234`
- **Student 2**: ID: `stu02` | Password: `Test@5678`

## 📊 ER Diagram (Conceptual)

```mermaid
erDiagram
    USER ||--o{ EXAM_SESSION : starts
    EXAM_SESSION ||--o{ EXAM_RESULT : generates
    EXAM_SESSION }|..|{ QUESTION : contains
    
    USER {
        string id PK
        string name
        string email
        string phone
        string passwordHash
        string role
    }
    
    QUESTION {
        int id PK
        string text
        list options
        int correctIndex
        int marks
    }
    
    EXAM_SESSION {
        string userId FK
        datetime startTime
        map answers
        set flaggedQuestions
        boolean submitted
    }
    
    EXAM_RESULT {
        string userId FK
        int score
        int totalMarks
        datetime submissionTime
    }
```

## 🧪 Verification

Run the automated tests:
```bash
mvn test
```

Manual verification points:
- Account lockout after 3 failed logins.
- Real-time question status updates in the navigator.
- Auto-submission when the timer hits zero.
- Redirect to login when trying to access `/profile` without session.
