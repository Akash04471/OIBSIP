package com.exam.model;

import java.io.Serializable;
import java.util.List;

/**
 * Entity representing a Multiple Choice Question (MCQ).
 */
public class Question implements Serializable {
    private int id;
    private String text;
    private List<String> options;
    private int correctIndex;
    private int marks;

    public Question() {}

    public Question(int id, String text, List<String> options, int correctIndex, int marks) {
        this.id = id;
        this.text = text;
        this.options = options;
        this.correctIndex = correctIndex;
        this.marks = marks;
    }

    // Getters and Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getText() { return text; }
    public void setText(String text) { this.text = text; }
    public List<String> getOptions() { return options; }
    public void setOptions(List<String> options) { this.options = options; }
    public int getCorrectIndex() { return correctIndex; }
    public void setCorrectIndex(int correctIndex) { this.correctIndex = correctIndex; }
    public int getMarks() { return marks; }
    public void setMarks(int marks) { this.marks = marks; }
}
