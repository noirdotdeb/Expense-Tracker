const form = document.getElementById("expense-form");

let totalIncome = 0;
let totalExpenses = 0;

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value); // convert string -> number
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const currency = document.getElementById("currency").value;
    const type = document.getElementById("type").value;

   
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${description}</td>
        <td>${currency}${amount}</td>
        <td>${date}</td>
        <td>${category}</td>
    `;
    document.getElementById("Expenses-table").appendChild(row);


    if (type === "Income") {
        totalIncome = totalIncome + amount;
    } else {
        totalExpenses = totalExpenses + amount;
    }

    // Math.round trick to avoid floating-point inaccuracies (e.g. 0.1 + 0.2 = 0.30000000000000004)
    totalIncome = Math.round(totalIncome * 100) / 100;
    totalExpenses = Math.round(totalExpenses * 100) / 100;
    const balance = Math.round((totalIncome - totalExpenses) * 100) / 100;

    // update the stat cards on the page
    document.getElementById("total-income").textContent = currency + totalIncome.toFixed(2);
    document.getElementById("total-expenses").textContent = currency + totalExpenses.toFixed(2);
    document.getElementById("balance").textContent = currency + balance.toFixed(2);
});
