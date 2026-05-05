package com.exam.dao;

import com.exam.model.Question;
import com.exam.model.User;
import com.exam.util.BCryptUtil;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Thread-safe in-memory database for demo purposes.
 * Simulates a real database with DAO-ready collections.
 */
public class InMemoryDatabase {
    private static final InMemoryDatabase INSTANCE = new InMemoryDatabase();

    private final Map<String, User> users = new ConcurrentHashMap<>();
    private final List<Question> questions = new ArrayList<>();
    private final Map<String, Integer> failedAttempts = new ConcurrentHashMap<>();
    private final Map<String, Long> lockoutTime = new ConcurrentHashMap<>();

    private InMemoryDatabase() {
        seedData();
    }

    public static InMemoryDatabase getInstance() {
        return INSTANCE;
    }

    private void seedData() {
        // Students
        users.put("stu01", new User("stu01", "Alex Kim", "alex@example.com", BCryptUtil.hash("Test@1234"), User.Role.STUDENT));
        users.get("stu01").setPhone("1234567890");
        
        users.put("stu02", new User("stu02", "Priya Nair", "priya@example.com", BCryptUtil.hash("Test@5678"), User.Role.STUDENT));
        users.get("stu02").setPhone("0987654321");

        // Java Questions
        addQuestion(1, "Which of the following is not a Java features?", Arrays.asList("Dynamic", "Architecture Neutral", "Use of pointers", "Object Oriented"), 2);
        addQuestion(2, "The \\u0000 notation in Java represents?", Arrays.asList("Null value", "Standard escape character", "Unicode character", "None of the above"), 2);
        addQuestion(3, "What is the return type of the hashCode() method in the Object class?", Arrays.asList("Object", "int", "long", "void"), 1);
        addQuestion(4, "Which package contains the Random class?", Arrays.asList("java.util", "java.lang", "java.io", "java.net"), 0);
        addQuestion(5, "An interface with no fields or methods is known as a?", Arrays.asList("Runnable Interface", "Marker Interface", "Abstract Interface", "Functional Interface"), 1);
        addQuestion(6, "Which keyword is used for accessing the features of a package?", Arrays.asList("package", "import", "extends", "export"), 1);
        addQuestion(7, "In Java, what is the default value of a boolean variable?", Arrays.asList("true", "false", "0", "null"), 1);
        addQuestion(8, "Which of these cannot be used for a variable name in Java?", Arrays.asList("identifier", "keyword", "variable", "none of the mentioned"), 1);
        addQuestion(9, "What is the size of float and double in Java?", Arrays.asList("32 and 64", "64 and 64", "32 and 32", "64 and 32"), 0);
        addQuestion(10, "Which method can be used to find the length of a string in Java?", Arrays.asList("getSize()", "length()", "len()", "index()"), 1);
        addQuestion(11, "Which of these selection statements are available in Java?", Arrays.asList("if", "switch", "both if and switch", "none of the mentioned"), 2);
        addQuestion(12, "Which component is used to compile, debug and execute the java programs?", Arrays.asList("JRE", "JIT", "JDK", "JVM"), 2);
        addQuestion(13, "Which of these is an entry point for a Java program?", Arrays.asList("main method", "init method", "start method", "run method"), 0);
        addQuestion(14, "Which of the following is a reserved keyword in Java?", Arrays.asList("object", "strictfp", "main", "system"), 1);
        addQuestion(15, "Which class is the superclass of every class in Java?", Arrays.asList("ArrayList", "Abstract", "Object", "String"), 2);
    }

    private void addQuestion(int id, String text, List<String> options, int correctIndex) {
        questions.add(new Question(id, text, options, correctIndex, 10)); // 10 marks each
    }

    public User getUser(String id) { return users.get(id); }
    public User getUserByEmail(String email) {
        return users.values().stream().filter(u -> u.getEmail().equals(email)).findFirst().orElse(null);
    }
    public void updateUser(User user) { users.put(user.getId(), user); }
    public List<Question> getAllQuestions() { return new ArrayList<>(questions); }
    
    // Auth helpers
    public int getFailedAttempts(String userId) { return failedAttempts.getOrDefault(userId, 0); }
    public void incrementFailedAttempts(String userId) { 
        failedAttempts.put(userId, getFailedAttempts(userId) + 1); 
    }
    public void resetFailedAttempts(String userId) { failedAttempts.remove(userId); lockoutTime.remove(userId); }
    public void setLockoutTime(String userId, long time) { lockoutTime.put(userId, time); }
    public long getLockoutTime(String userId) { return lockoutTime.getOrDefault(userId, 0L); }
}
