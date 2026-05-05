import java.math.BigDecimal;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Core banking logic and user repository.
 * Implements the Singleton pattern to ensure a single data store.
 * Also defines the Strategy pattern for transaction execution.
 */
public class Bank {
    private static Bank instance;
    private final Map<String, Account> accounts;

    private Bank() {
        this.accounts = new ConcurrentHashMap<>();
        initializeDemoData();
    }

    public static synchronized Bank getInstance() {
        if (instance == null) {
            instance = new Bank();
        }
        return instance;
    }

    private void initializeDemoData() {
        // ID: user01  PIN: 1234  Balance: $2,500.00
        Account u1 = new Account("user01", "1234", new BigDecimal("2500.00"));
        seedHistory(u1);
        accounts.put(u1.getUserId(), u1);

        // ID: user02  PIN: 5678  Balance: $750.00
        Account u2 = new Account("user02", "5678", new BigDecimal("750.00"));
        seedHistory(u2);
        accounts.put(u2.getUserId(), u2);
    }

    private void seedHistory(Account account) {
        account.postTransaction(new Transaction.Builder()
                .setType(Transaction.TransactionType.DEPOSIT)
                .setAmount(new BigDecimal("1000.00"))
                .setDescription("Initial Deposit")
                .build());
        account.postTransaction(new Transaction.Builder()
                .setType(Transaction.TransactionType.WITHDRAWAL)
                .setAmount(new BigDecimal("200.00"))
                .setDescription("ATM Withdrawal")
                .build());
    }

    public Account authenticate(String userId, String pin) throws AuthenticationException, AccountNotFoundException {
        Account account = accounts.get(userId);
        if (account == null) {
            throw new AccountNotFoundException("Account not found for User ID: " + userId);
        }
        if (account.isLocked()) {
            throw new AuthenticationException("Account is locked due to too many failed attempts.");
        }
        if (account.checkPin(pin)) {
            return account;
        } else {
            throw new AuthenticationException("Invalid PIN. Please try again.");
        }
    }

    public Optional<Account> getAccount(String userId) {
        return Optional.ofNullable(accounts.get(userId));
    }

    /**
     * Executes a transaction using the Strategy pattern.
     */
    public void executeTransaction(Account account, BigDecimal amount, TransactionStrategy strategy) 
            throws InsufficientFundsException {
        strategy.execute(account, amount);
    }

    /**
     * Strategy interface for different types of bank operations.
     */
    @FunctionalInterface
    public interface TransactionStrategy {
        void execute(Account account, BigDecimal amount) throws InsufficientFundsException;
    }

    // --- Custom Exceptions ---

    public static class AuthenticationException extends Exception {
        public AuthenticationException(String message) { super(message); }
    }

    public static class AccountNotFoundException extends Exception {
        public AccountNotFoundException(String message) { super(message); }
    }

    public static class InsufficientFundsException extends Exception {
        public InsufficientFundsException(String message) { super(message); }
    }
}
