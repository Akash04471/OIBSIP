import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Represents a user's bank account.
 * Handles balance management, transaction history, and security state.
 * Implements the Observer pattern for low-balance alerts.
 */
public class Account {
    private final String userId;
    private final String pin;
    private BigDecimal balance;
    private final List<Transaction> history;
    private boolean locked;
    private int loginAttempts;
    private static final BigDecimal LOW_BALANCE_THRESHOLD = new BigDecimal("100.00");
    private final List<LowBalanceObserver> observers = new CopyOnWriteArrayList<>();

    /**
     * Interface for the Observer pattern to handle low balance alerts.
     */
    public interface LowBalanceObserver {
        void onLowBalance(String userId, BigDecimal currentBalance);
    }

    public Account(String userId, String pin, BigDecimal initialBalance) {
        this.userId = userId;
        this.pin = pin;
        this.balance = initialBalance;
        this.history = Collections.synchronizedList(new ArrayList<>());
        this.locked = false;
        this.loginAttempts = 0;
    }

    public String getUserId() {
        return userId;
    }

    public boolean checkPin(String inputPin) {
        if (locked) return false;
        if (this.pin.equals(inputPin)) {
            loginAttempts = 0;
            return true;
        } else {
            loginAttempts++;
            if (loginAttempts >= 3) {
                locked = true;
            }
            return false;
        }
    }

    public boolean isLocked() {
        return locked;
    }

    public BigDecimal getBalance() {
        return balance;
    }

    public List<Transaction> getHistory() {
        return new ArrayList<>(history); // Return defensive copy
    }

    /**
     * Updates balance and records transaction.
     * Triggers low balance observers if threshold is breached.
     */
    public synchronized void postTransaction(Transaction transaction) {
        if (transaction.type() == Transaction.TransactionType.WITHDRAWAL || 
            transaction.type() == Transaction.TransactionType.TRANSFER_OUT) {
            this.balance = this.balance.subtract(transaction.amount());
        } else {
            this.balance = this.balance.add(transaction.amount());
        }
        history.add(transaction);
        
        if (this.balance.compareTo(LOW_BALANCE_THRESHOLD) < 0) {
            notifyObservers();
        }
    }

    public void addObserver(LowBalanceObserver observer) {
        observers.add(observer);
    }

    private void notifyObservers() {
        for (LowBalanceObserver observer : observers) {
            observer.onLowBalance(userId, balance);
        }
    }
}
