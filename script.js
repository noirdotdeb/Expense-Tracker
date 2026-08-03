const form = document.getElementById("expense-form");

form.addEventListener("submit", function(event) {
    event.preventDefault(); 
    const description = document.getElementById("description").value;
const amount = document.getElementById("amount").value;
const date = document.getElementById("date").value;
const category = document.getElementById("category").value;
const currency = document.getElementById("currency").value;
const type = document.getElementById("type").value;
console.log("Form submitted:", description, amount, date, category, currency, type);
});