import java.math.BigDecimal;
import java.util.List;

/**
 * Main application entry point and session controller.
 * Orchestrates the interaction between the User, Bank, and UI.
 */
public class ATM {
    private final Bank bank;
    private final ATMInterface ui;
    private Account currentAccount;

    public ATM() {
        this.bank = Bank.getInstance();
        this.ui = new ATMInterface();
    }

    public static void main(String[] args) {
        ATM atm = new ATM();
        atm.run();
    }

    /**
     * Main execution loop for the ATM system.
     */
    public void run() {
        ui.clearScreen();
        ui.printHeader("Welcome to Global Trust ATM");

        while (true) {
            if (currentAccount == null) {
                handleLogin();
            } else {
                handleMenu();
            }
        }
    }

    private void handleLogin() {
        String userId = ui.readString("Enter User ID");
        String pin = ui.readPin("Enter PIN");

        try {
            ui.simulateLoading("Authenticating");
            currentAccount = bank.authenticate(userId, pin);
            ui.showSuccess("Login Successful! Welcome, " + currentAccount.getUserId());
            
            // Attach low-balance observer
            currentAccount.addObserver((id, balance) -> 
                ui.showWarning("LOW BALANCE ALERT: Account " + id + " balance is $" + balance));
                
        } catch (Bank.AuthenticationException | Bank.AccountNotFoundException e) {
            ui.showError(e.getMessage());
        }
    }

    private void handleMenu() {
        ui.displayMenu();
        String choice = ui.readString("");

        switch (choice) {
            case "1" -> showHistory();
            case "2" -> handleWithdrawal();
            case "3" -> handleDeposit();
            case "4" -> handleTransfer();
            case "5" -> handleQuit();
            default -> ui.showError("Invalid option. Please choose 1-5.");
        }
    }

    private void showHistory() {
        ui.printHeader("Transaction History");
        List<Transaction> history = currentAccount.getHistory();
        if (history.isEmpty()) {
            ui.showWarning("No transactions found.");
        } else {
            System.out.println(String.format("%-20s | %-12s | %s", "TIMESTAMP", "TYPE", "AMOUNT"));
            System.out.println("-".repeat(80));
            // Paginated/Most-recent-first logic
            for (int i = history.size() - 1; i >= 0; i--) {
                System.out.println(history.get(i));
            }
        }
        ui.readString("\nPress Enter to return to menu");
        ui.clearScreen();
    }

    private void handleWithdrawal() {
        BigDecimal amount = ui.readAmount("Enter withdrawal amount");
        try {
            ui.simulateLoading("Processing Withdrawal");
            bank.executeTransaction(currentAccount, amount, (acc, amt) -> {
                if (acc.getBalance().compareTo(amt) < 0) {
                    throw new Bank.InsufficientFundsException("Insufficient funds for this withdrawal.");
                }
                Transaction t = new Transaction.Builder()
                        .setType(Transaction.TransactionType.WITHDRAWAL)
                        .setAmount(amt)
                        .setDescription("ATM Withdrawal")
                        .build();
                acc.postTransaction(t);
            });
            ui.showSuccess("Withdrawal complete.");
            ui.printReceipt("Withdrawal", amount, currentAccount.getBalance());
        } catch (Bank.InsufficientFundsException e) {
            ui.showError(e.getMessage());
        }
    }

    private void handleDeposit() {
        BigDecimal amount = ui.readAmount("Enter deposit amount");
        ui.simulateLoading("Processing Deposit");
        try {
            bank.executeTransaction(currentAccount, amount, (acc, amt) -> {
                Transaction t = new Transaction.Builder()
                        .setType(Transaction.TransactionType.DEPOSIT)
                        .setAmount(amt)
                        .setDescription("ATM Deposit")
                        .build();
                acc.postTransaction(t);
            });
            ui.showSuccess("Deposit successful.");
            ui.printReceipt("Deposit", amount, currentAccount.getBalance());
        } catch (Bank.InsufficientFundsException ignored) {} // Won't happen for deposit
    }

    private void handleTransfer() {
        String targetId = ui.readString("Enter Target User ID");
        BigDecimal amount = ui.readAmount("Enter transfer amount");

        try {
            Account targetAccount = bank.getAccount(targetId)
                    .orElseThrow(() -> new Bank.AccountNotFoundException("Target account not found."));

            if (targetAccount.getUserId().equals(currentAccount.getUserId())) {
                ui.showError("Cannot transfer to yourself.");
                return;
            }

            ui.simulateLoading("Processing Transfer");
            bank.executeTransaction(currentAccount, amount, (acc, amt) -> {
                if (acc.getBalance().compareTo(amt) < 0) {
                    throw new Bank.InsufficientFundsException("Insufficient funds for transfer.");
                }
                
                // Debit from source
                acc.postTransaction(new Transaction.Builder()
                        .setType(Transaction.TransactionType.TRANSFER_OUT)
                        .setAmount(amt)
                        .setDescription("Transfer to " + targetId)
                        .build());
                
                // Credit to target
                targetAccount.postTransaction(new Transaction.Builder()
                        .setType(Transaction.TransactionType.TRANSFER_IN)
                        .setAmount(amt)
                        .setDescription("Transfer from " + acc.getUserId())
                        .build());
            });
            ui.showSuccess("Transfer successful.");
            ui.printReceipt("Transfer Out", amount, currentAccount.getBalance());
        } catch (Bank.AccountNotFoundException | Bank.InsufficientFundsException e) {
            ui.showError(e.getMessage());
        }
    }

    private void handleQuit() {
        ui.printHeader("Session Summary");
        System.out.printf("Final Balance: $%.2f%n", currentAccount.getBalance());
        ui.showSuccess("Thank you for using Global Trust ATM. Goodbye!");
        System.exit(0);
    }
}
