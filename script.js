const form = document.getElementById("expense-form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = document.getElementById("description").value;
    const amount = document.getElementById("amount").value;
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
});