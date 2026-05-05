package com.exam.service;

import com.exam.exception.ExamClosedException;
import com.exam.model.ExamResult;
import com.exam.model.ExamSession;
import com.exam.model.Question;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

import java.util.List;

public class ExamServiceTest {
    private ExamService examService;

    @BeforeEach
    void setUp() {
        examService = new ExamService();
    }

    @Test
    void testStartExam() {
        ExamSession session = examService.startExam("stu01");
        assertNotNull(session);
        assertEquals(15, session.getQuestions().size());
        assertFalse(session.isSubmitted());
    }

    @Test
    void testScoring() throws ExamClosedException {
        ExamSession session = examService.startExam("stu01");
        List<Question> questions = session.getQuestions();
        
        // Answer first question correctly
        Question q1 = questions.get(0);
        examService.saveAnswer(session, q1.getId(), q1.getCorrectIndex());
        
        // Answer second question incorrectly
        Question q2 = questions.get(1);
        int wrongIdx = (q2.getCorrectIndex() + 1) % 4;
        examService.saveAnswer(session, q2.getId(), wrongIdx);
        
        ExamResult result = examService.submitExam(session);
        
        assertEquals(1, result.correctAnswers());
        assertEquals(2, result.attemptedQuestions());
        assertEquals(10, result.score()); // 10 marks per correct answer
    }
}
