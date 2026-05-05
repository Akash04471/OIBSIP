import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * Immutable transaction record representing a financial operation in the system.
 * Implements the Builder pattern for flexible construction.
 *
 * @param type        The type of transaction (DEPOSIT, WITHDRAWAL, etc.)
 * @param amount      The monetary value of the transaction
 * @param timestamp   The date and time the transaction occurred
 * @param description A human-readable description of the event
 */
public record Transaction(
        TransactionType type,
        BigDecimal amount,
        LocalDateTime timestamp,
        String description
) {
    /**
     * Enum defining the supported transaction categories.
     */
    public enum TransactionType {
        DEPOSIT("DEPOSIT"),
        WITHDRAWAL("WITHDRAWAL"),
        TRANSFER_IN("TRANSFER IN"),
        TRANSFER_OUT("TRANSFER OUT");

        private final String label;

        TransactionType(String label) {
            this.label = label;
        }

        public String getLabel() {
            return label;
        }
    }

    /**
     * Static builder for Transaction objects.
     */
    public static class Builder {
        private TransactionType type;
        private BigDecimal amount;
        private LocalDateTime timestamp = LocalDateTime.now();
        private String description;

        public Builder setType(TransactionType type) {
            this.type = type;
            return this;
        }

        public Builder setAmount(BigDecimal amount) {
            this.amount = amount;
            return this;
        }

        public Builder setTimestamp(LocalDateTime timestamp) {
            this.timestamp = timestamp;
            return this;
        }

        public Builder setDescription(String description) {
            this.description = description;
            return this;
        }

        public Transaction build() {
            if (type == null || amount == null) {
                throw new IllegalStateException("Type and Amount are required for a transaction.");
            }
            return new Transaction(type, amount, timestamp, description);
        }
    }

    @Override
    public String toString() {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
        return String.format("%-20s | %-12s | %s",
                timestamp.format(formatter),
                type.getLabel(),
                amount.setScale(2, RoundingMode.HALF_UP).toString());
    }
}
