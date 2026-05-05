package com.exam.service;

import com.exam.dao.InMemoryDatabase;
import com.exam.exception.ExamClosedException;
import com.exam.model.ExamResult;
import com.exam.model.ExamSession;
import com.exam.model.Question;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Collections;
import java.util.List;
import java.util.Map;

/**
 * Service for managing examination lifecycle and scoring.
 */
public class ExamService {
    private final InMemoryDatabase db = InMemoryDatabase.getInstance();
    private static final long EXAM_DURATION_MINUTES = 20; // Demo duration
    private static final long GRACE_PERIOD_SECONDS = 10;

    public ExamSession startExam(String userId) {
        List<Question> questions = db.getAllQuestions();
        Collections.shuffle(questions);
        return new ExamSession(userId, questions, EXAM_DURATION_MINUTES);
    }

    public void saveAnswer(ExamSession session, int questionId, int optionIndex) throws ExamClosedException {
        validateSession(session);
        session.getAnswers().put(questionId, optionIndex);
    }

    public void toggleFlag(ExamSession session, int questionId) throws ExamClosedException {
        validateSession(session);
        if (session.getFlaggedQuestions().contains(questionId)) {
            session.getFlaggedQuestions().remove(questionId);
        } else {
            session.getFlaggedQuestions().add(questionId);
        }
    }

    public ExamResult submitExam(ExamSession session) {
        session.setSubmitted(true);
        
        int totalQuestions = session.getQuestions().size();
        int attempted = session.getAnswers().size();
        int correct = 0;
        int totalMarks = 0;
        int earnedMarks = 0;

        Map<Integer, Question> questionMap = new java.util.HashMap<>();
        session.getQuestions().forEach(q -> questionMap.put(q.getId(), q));

        for (Map.Entry<Integer, Integer> entry : session.getAnswers().entrySet()) {
            Question q = questionMap.get(entry.getKey());
            if (q != null) {
                totalMarks += q.getMarks();
                if (q.getCorrectIndex() == entry.getValue()) {
                    correct++;
                    earnedMarks += q.getMarks();
                }
            }
        }

        // Add marks for unattempted questions to totalMarks calculation if needed
        // but usually totalMarks is sum of all questions
        int actualTotalMarks = session.getQuestions().stream().mapToInt(Question::getMarks).sum();

        return new ExamResult(
            session.getUserId(),
            totalQuestions,
            attempted,
            correct,
            actualTotalMarks,
            earnedMarks,
            LocalDateTime.now()
        );
    }

    private void validateSession(ExamSession session) throws ExamClosedException {
        if (session.isSubmitted()) {
            throw new ExamClosedException("Exam already submitted.");
        }
        
        long elapsedSeconds = ChronoUnit.SECONDS.between(session.getStartTime(), LocalDateTime.now());
        if (elapsedSeconds > (session.getDurationMinutes() * 60 + GRACE_PERIOD_SECONDS)) {
            throw new ExamClosedException("Time expired. Submission rejected.");
        }
    }
}
