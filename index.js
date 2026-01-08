let expenses = [];
let editIndex = -1;

const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const amount = document.getElementById("amount").value;
    const description = document.getElementById("description").value;
    const category = document.getElementById("category").value;

    const expense = { amount, description, category };

    if (editIndex === -1) {
        expenses.push(expense);
    } else {
        expenses[editIndex] = expense;
        editIndex = -1;
    }

    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
    form.reset();
});

function displayExpenses() {
    expenseList.innerHTML = "";

    expenses.forEach((exp, index) => {
        expenseList.innerHTML += `
            <tr>
                <td>${exp.amount}</td>
                <td>${exp.description}</td>
                <td>${exp.category}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editExpense(${index})">Edit</button>
                    <button class="btn btn-danger btn-sm" onclick="deleteExpense(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

function editExpense(index) {
    const exp = expenses[index];
    document.getElementById("amount").value = exp.amount;
    document.getElementById("description").value = exp.description;
    document.getElementById("category").value = exp.category;

    editIndex = index;
}
