# Production-Grade ATM Simulation System

A resilient, console-based ATM simulation built with Java 17+, following clean architecture principles and design patterns.

## 🚀 Getting Started

### Prerequisites
- **JDK 17 or higher** installed.
- Terminal with ANSI color support (standard on most modern OSs).

### Compilation
From the project root directory, run:
```bash
javac *.java
```

### Execution
Run the main entry point:
```bash
java ATM
```

## 🛠 Features
- **Secure Authentication**: User ID and PIN verification with a 3-attempt lockout mechanism.
- **Transaction History**: Paginated view of recent activities.
- **Monetary Precision**: Uses `BigDecimal` for all calculations to avoid floating-point errors.
- **Design Patterns**:
    - **Singleton**: `Bank` ensures a single source of truth for data.
    - **Strategy**: Transaction execution (Withdraw/Deposit/Transfer) handled via functional strategies.
    - **Builder**: `Transaction` records are constructed using a fluent API.
    - **Observer**: Automatic "Low Balance" alerts triggered when the balance falls below $100.
- **Rich Console UI**: ANSI colors, ASCII borders, and simulated loading delays for a premium feel.

## 📊 Class Diagram

```mermaid
classDiagram
    class ATM {
        +main(args)
        +run()
    }
    class Bank {
        <<Singleton>>
        -Map accounts
        +authenticate(id, pin)
        +executeTransaction(acc, amt, strategy)
    }
    class Account {
        -String userId
        -BigDecimal balance
        -List history
        +postTransaction(t)
        +addObserver(o)
    }
    class Transaction {
        <<Record>>
        +TransactionType type
        +BigDecimal amount
        +LocalDateTime timestamp
    }
    class ATMInterface {
        +printHeader(title)
        +readAmount(prompt)
        +simulateLoading(action)
    }

    ATM --> Bank
    ATM --> ATMInterface
    Bank --> Account
    Account --> Transaction
    Account ..> LowBalanceObserver : Notifies
```

## 🧪 Demo Data
- **User 1**: `user01` | `1234` | $2,500.00
- **User 2**: `user02` | `5678` | $750.00
