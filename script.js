let expenses = [];
let total = 0;

function addExpense(){

let name = document.getElementById("expenseName").value;
let amount = document.getElementById("expenseAmount").value;
let error = document.getElementById("error");

if(name === "" || amount === ""){

error.innerText = "Please enter all fields";
return;

}

error.innerText = "";

let expense = {
name: name,
amount: Number(amount)
};

expenses.push(expense);

updateUI();

document.getElementById("expenseName").value = "";
document.getElementById("expenseAmount").value = "";

}

function updateUI(){

let list = document.getElementById("list");

list.innerHTML = "";

total = 0;

expenses.forEach((expense,index)=>{

total += expense.amount;

let li = document.createElement("li");

li.innerHTML = `
${expense.name} - ₹${expense.amount}
<button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
`;

list.appendChild(li);

});

document.getElementById("total").innerText = total;

}

function deleteExpense(index){

expenses.splice(index,1);

updateUI();

}