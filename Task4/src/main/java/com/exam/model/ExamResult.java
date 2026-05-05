package com.exam.model;

import java.io.Serializable;
import java.time.LocalDateTime;

/**
 * Immutable snapshot of an exam result.
 */
public class ExamResult implements Serializable {
    private final String userId;
    private final int totalQuestions;
    private final int attemptedQuestions;
    private final int correctAnswers;
    private final int totalMarks;
    private final int score;
    private final LocalDateTime submissionTime;

    public ExamResult(
        String userId,
        int totalQuestions,
        int attemptedQuestions,
        int correctAnswers,
        int totalMarks,
        int score,
        LocalDateTime submissionTime
    ) {
        this.userId = userId;
        this.totalQuestions = totalQuestions;
        this.attemptedQuestions = attemptedQuestions;
        this.correctAnswers = correctAnswers;
        this.totalMarks = totalMarks;
        this.score = score;
        this.submissionTime = submissionTime;
    }

    public String getUserId() { return userId; }
    public int getTotalQuestions() { return totalQuestions; }
    public int getAttemptedQuestions() { return attemptedQuestions; }
    public int getCorrectAnswers() { return correctAnswers; }
    public int getTotalMarks() { return totalMarks; }
    public int getScore() { return score; }
    public LocalDateTime getSubmissionTime() { return submissionTime; }
}
