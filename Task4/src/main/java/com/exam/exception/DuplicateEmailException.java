package com.exam.exception;

public class DuplicateEmailException extends Exception {
    public DuplicateEmailException(String message) { super(message); }
}
