package com.exam.service;

import com.exam.dao.InMemoryDatabase;
import com.exam.exception.DuplicateEmailException;
import com.exam.model.User;

/**
 * Service for user profile management.
 */
public class UserService {
    private final InMemoryDatabase db = InMemoryDatabase.getInstance();

    public void updateProfile(String userId, String name, String email, String phone) throws DuplicateEmailException {
        User existing = db.getUserByEmail(email);
        if (existing != null && !existing.getId().equals(userId)) {
            throw new DuplicateEmailException("Email " + email + " is already in use.");
        }

        User user = db.getUser(userId);
        if (user != null) {
            user.setName(name);
            user.setEmail(email);
            user.setPhone(phone);
            db.updateUser(user);
        }
    }
}
