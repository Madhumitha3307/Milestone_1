
// Get HTML elements
const form = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const transactionList = document.getElementById("transactionList");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

// Load saved transactions
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Format amount in Indian Rupees
function formatAmount(amount) {
    return "₹" + amount.toFixed(2);
}

// Add transaction
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value.trim();
    const date = dateInput.value;

    // Validation
    if (!description || !category || !date || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter valid transaction details!");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    // Save to localStorage
    saveTransactions();

    // Update display
    displayTransactions();

    // Clear form
    form.reset();
});

// Save transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Display transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML =
            "<p>No transactions yet!</p>";
    }

    transactions.forEach(function(transaction) {

        const div = document.createElement("div");
        div.className = "transaction " + transaction.type;

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = transaction.description;

        const info = document.createElement("p");
        info.textContent =
            transaction.category + " | " + transaction.date;

        details.appendChild(title);
        details.appendChild(info);

        const amount = document.createElement("strong");
        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            formatAmount(transaction.amount);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        div.appendChild(details);
        div.appendChild(amount);
        div.appendChild(deleteButton);

        transactionList.appendChild(div);
    });

    updateSummary();
}

// Update summary cards
function updateSummary() {

    const income = transactions
        .filter(t => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const currentBalance = income - expense;

    totalIncome.textContent = formatAmount(income);
    totalExpense.textContent = formatAmount(expense);
    balance.textContent = formatAmount(currentBalance);
}

// Delete transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    displayTransactions();
}

// Display saved transactions when page loads
displayTransactions();
