import java.io.Console;
import java.math.BigDecimal;
import java.util.Scanner;

/**
 * Handles all Console I/O and UI rendering.
 * Provides formatted output, color-coded feedback, and input validation.
 */
public class ATMInterface {
    private static final String RESET = "\u001B[0m";
    private static final String RED = "\u001B[31m";
    private static final String GREEN = "\u001B[32m";
    private static final String YELLOW = "\u001B[33m";
    private static final String CYAN = "\u001B[36m";
    private static final String CLEAR_SCREEN = "\033[H\033[2J";

    private final Scanner scanner;
    private final Console console;

    public ATMInterface() {
        this.scanner = new Scanner(System.in);
        this.console = System.console();
    }

    public void clearScreen() {
        System.out.print(CLEAR_SCREEN);
        System.out.flush();
    }

    public void printHeader(String title) {
        System.out.println(CYAN + "=".repeat(80));
        int padding = (80 - title.length()) / 2;
        System.out.println(" ".repeat(padding) + title.toUpperCase());
        System.out.println("=".repeat(80) + RESET);
    }

    public void printMessage(String message, String color) {
        System.out.println(color + " >>> " + message + RESET);
    }

    public void showError(String error) {
        printMessage(error, RED);
    }

    public void showSuccess(String msg) {
        printMessage(msg, GREEN);
    }

    public void showWarning(String msg) {
        printMessage(msg, YELLOW);
    }

    public String readString(String prompt) {
        System.out.print(CYAN + prompt + ": " + RESET);
        return scanner.nextLine().trim();
    }

    public String readPin(String prompt) {
        if (console != null) {
            char[] pinChars = console.readPassword(CYAN + prompt + ": " + RESET);
            return new String(pinChars);
        }
        return readString(prompt); // Fallback if no console (e.g. IDE)
    }

    public BigDecimal readAmount(String prompt) {
        while (true) {
            String input = readString(prompt);
            try {
                BigDecimal amount = new BigDecimal(input);
                if (amount.compareTo(BigDecimal.ZERO) <= 0) {
                    showError("Amount must be positive.");
                    continue;
                }
                return amount;
            } catch (NumberFormatException e) {
                showError("Invalid amount format. Use e.g. 100.00");
            }
        }
    }

    public void displayMenu() {
        System.out.println("\n" + CYAN + "[1]" + RESET + " Transaction History");
        System.out.println(CYAN + "[2]" + RESET + " Withdraw");
        System.out.println(CYAN + "[3]" + RESET + " Deposit");
        System.out.println(CYAN + "[4]" + RESET + " Transfer");
        System.out.println(CYAN + "[5]" + RESET + " Quit");
        System.out.print("\nSelect an option: ");
    }

    public void simulateLoading(String action) {
        System.out.print(YELLOW + action);
        for (int i = 0; i < 3; i++) {
            try {
                Thread.sleep(400);
                System.out.print(".");
            } catch (InterruptedException ignored) {}
        }
        System.out.println(RESET);
    }

    public void printReceipt(String type, BigDecimal amount, BigDecimal newBalance) {
        System.out.println("\n" + "-".repeat(30));
        System.out.println("      ATM RECEIPT");
        System.out.println("-".repeat(30));
        System.out.printf("%-15s: %s%n", "Operation", type);
        System.out.printf("%-15s: $%.2f%n", "Amount", amount);
        System.out.printf("%-15s: $%.2f%n", "Balance", newBalance);
        System.out.println("-".repeat(30) + "\n");
    }
}
