package com.exam.service;

import com.exam.dao.InMemoryDatabase;
import com.exam.exception.AuthException;
import com.exam.model.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

public class AuthServiceTest {
    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService();
        // Reset state if needed, though InMemoryDatabase is a singleton
        InMemoryDatabase.getInstance().resetFailedAttempts("stu01");
    }

    @Test
    void testSuccessfulLogin() throws AuthException {
        User user = authService.login("stu01", "Test@1234");
        assertNotNull(user);
        assertEquals("Alex Kim", user.getName());
    }

    @Test
    void testFailedLogin() {
        assertThrows(AuthException.class, () -> {
            authService.login("stu01", "wrongpass");
        });
    }

    @Test
    void testAccountLockout() {
        String userId = "stu01";
        // Attempt 3 wrong passwords
        for (int i = 0; i < 3; i++) {
            assertThrows(AuthException.class, () -> authService.login(userId, "wrong"));
        }
        
        AuthException ex = assertThrows(AuthException.class, () -> authService.login(userId, "Test@1234"));
        assertTrue(ex.getMessage().contains("locked"));
    }
}
