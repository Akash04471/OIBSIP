package com.exam.service;

import com.exam.dao.InMemoryDatabase;
import com.exam.exception.AuthException;
import com.exam.model.User;
import com.exam.util.BCryptUtil;

import java.util.concurrent.TimeUnit;

/**
 * Service for authentication and session lifecycle.
 */
public class AuthService {
    private final InMemoryDatabase db = InMemoryDatabase.getInstance();
    private static final int MAX_ATTEMPTS = 3;
    private static final long LOCKOUT_DURATION_MS = TimeUnit.MINUTES.toMillis(15);

    public User login(String userId, String password) throws AuthException {
        long lockoutEnd = db.getLockoutTime(userId);
        if (lockoutEnd > System.currentTimeMillis()) {
            long remaining = TimeUnit.MILLISECONDS.toMinutes(lockoutEnd - System.currentTimeMillis());
            throw new AuthException("Account locked. Try again in " + remaining + " minutes.");
        }

        User user = db.getUser(userId);
        if (user == null || !BCryptUtil.verify(password, user.getPasswordHash())) {
            db.incrementFailedAttempts(userId);
            if (db.getFailedAttempts(userId) >= MAX_ATTEMPTS) {
                db.setLockoutTime(userId, System.currentTimeMillis() + LOCKOUT_DURATION_MS);
                throw new AuthException("Too many failed attempts. Account locked for 15 minutes.");
            }
            throw new AuthException("Invalid username or password.");
        }

        db.resetFailedAttempts(userId);
        return user;
    }

    public void changePassword(String userId, String currentPass, String newPass) throws AuthException {
        User user = db.getUser(userId);
        if (user == null || !BCryptUtil.verify(currentPass, user.getPasswordHash())) {
            throw new AuthException("Current password incorrect.");
        }
        user.setPasswordHash(BCryptUtil.hash(newPass));
        db.updateUser(user);
    }
}
