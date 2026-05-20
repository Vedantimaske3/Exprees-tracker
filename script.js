const form = document.getElementById("expense-form");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const expenseList = document.getElementById("expense-list");
const total = document.getElementById("total");

let totalAmount = 0;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const expenseTitle = title.value;
    const expenseAmount = Number(amount.value);

    totalAmount += expenseAmount;
    total.textContent = totalAmount;

    const li = document.createElement("li");
    li.innerHTML = `
        ${expenseTitle} - ₹${expenseAmount}
        <button class="delete">Delete</button>
    `;

    li.querySelector(".delete").addEventListener("click", function() {
        totalAmount -= expenseAmount;
        total.textContent = totalAmount;
        li.remove();
    });

    expenseList.appendChild(li);

    title.value = "";
    amount.value = "";
});