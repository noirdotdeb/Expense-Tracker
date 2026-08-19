const form = document.getElementById("expense-form");

let totalExpenses = 0;

function updateStatCards(currency) {
    // Math.round trick to avoid floating-point inaccuracies (e.g. 0.1 + 0.2 = 0.30000000000000004)
    totalExpenses = Math.round(totalExpenses * 100) / 100;
    document.getElementById("total-expenses").textContent = currency + totalExpenses.toFixed(2);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value); // convert string -> number
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const currency = document.getElementById("currency").value;
    const type = document.getElementById("type").value;

    const row = document.createElement("tr");

    // store the raw data on the row itself so the delete button
    // can undo this entry's effect on the total later
    row.dataset.amount = amount;
    row.dataset.currency = currency;

    row.innerHTML = `
        <td>${description}</td>
        <td>${currency}${amount}</td>
        <td>${date}</td>
        <td>${category}</td>
        <td><button class="delete-btn" data-amount="${amount}" data-type="${type}">Delete</button></td>
    `;
    document.getElementById("Expenses-table").appendChild(row);

    totalExpenses = totalExpenses + amount;
    updateStatCards(currency);

    form.reset();
});

// event delegation: one listener on the table body handles clicks
// on every delete button, including ones added after page load
document.getElementById("Expenses-table").addEventListener("click", function(event) {
    if (!event.target.classList.contains("delete-btn")) return;

    const row = event.target.closest("tr");
    const amount = Number(row.dataset.amount);
    const currency = row.dataset.currency;

    totalExpenses = totalExpenses - amount;

    row.remove();
    updateStatCards(currency);
});