package com.exam.util;

import org.mindrot.jbcrypt.BCrypt;

/**
 * Utility for password hashing and verification using BCrypt.
 */
public class BCryptUtil {
    private static final int WORK_FACTOR = 12;

    public static String hash(String password) {
        return BCrypt.hashpw(password, BCrypt.gensalt(WORK_FACTOR));
    }

    public static boolean verify(String password, String hash) {
        try {
            return BCrypt.checkpw(password, hash);
        } catch (Exception e) {
            return false;
        }
    }
}
