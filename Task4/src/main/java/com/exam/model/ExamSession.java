package com.exam.model;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.HashSet;

/**
 * Tracks the state of an active exam session for a user.
 */
public class ExamSession implements Serializable {
    private String userId;
    private LocalDateTime startTime;
    private List<Question> questions;
    private Map<Integer, Integer> answers; // Question ID -> Selected Option Index
    private Set<Integer> flaggedQuestions;
    private boolean submitted;
    private long durationMinutes;

    public ExamSession(String userId, List<Question> questions, long durationMinutes) {
        this.userId = userId;
        this.questions = questions;
        this.startTime = LocalDateTime.now();
        this.answers = new HashMap<>();
        this.flaggedQuestions = new HashSet<>();
        this.submitted = false;
        this.durationMinutes = durationMinutes;
    }

    // Getters and Setters
    public String getUserId() { return userId; }
    public LocalDateTime getStartTime() { return startTime; }
    public List<Question> getQuestions() { return questions; }
    public Map<Integer, Integer> getAnswers() { return answers; }
    public Set<Integer> getFlaggedQuestions() { return flaggedQuestions; }
    public boolean isSubmitted() { return submitted; }
    public void setSubmitted(boolean submitted) { this.submitted = submitted; }
    public long getDurationMinutes() { return durationMinutes; }
}
