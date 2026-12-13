window.addEventListener("DOMContentLoaded", domLoaded);

// add this to any generated id to help keep them unique if user enters
// duplicate values.
let idCounter = 1;

// set up all my event listeners
function domLoaded() {
    document.getElementById("monthly-income")
        .addEventListener("keyup", evaluateBudget);
    document.getElementById("add-budget-item")
        .addEventListener("click", addBudgetItem);
    document.getElementById("new-budget-item")
        .addEventListener("keyup", hideErrorMessage);
}

// add a labeled spending category input the user can adjust
function addBudgetItem(event) {
    let userInput = document.getElementById("new-budget-item");
    let itemName = userInput.value;
    if (itemName.length == 0) {
        //prevent adding unnamed categories to budget
        document.getElementById("empty-category-error").classList.remove("hidden");
        return;
    }
    let newBudgetItem = document.createElement("div");
    newBudgetItem.innerHTML =
        `<label for="${itemName + idCounter}">${itemName}:</label>
        <div class="input-group">
        <span class="input-group-text">$</span>
        <input id="${itemName + idCounter}" type="number">
        </div>`;
    document.getElementById("budgetList").appendChild(newBudgetItem);
    idCounter++;
    // any changes to budget items will automatically update status
    newBudgetItem.addEventListener("keyup", evaluateBudget);
    userInput.value = "";
}

// calculate and display the amount the user is over or under budget
function evaluateBudget(event) {
    let income = document.getElementById("monthly-income").value;
    let spendingArray = document.querySelectorAll("#budgetList input");
    // subtract all spending from income
    for (expense of spendingArray) {
        income -= expense.value;
    }
    // error message was helpful for debugging. should not display anymore but I
    // am leaving it here just in case.
    let budgetStatus = "error";
    if (income == 0) {
        budgetStatus = "Perfect! You have allocated all of your income.";
    }
    if (income > 0) {
        budgetStatus = `You still have $${income.toFixed(2)} remaining to allocate.`;
    }
    if (income < 0) {
        budgetStatus = `You are $${Math.abs(income.toFixed(2))} over your budget.`;
    }
    document.getElementById("budgetResult").innerHTML = budgetStatus;
}

// called when user types in category creator input, to clear the message about
// needing to name their category. The if condition ensures that something like 
// pressing backspace on the empty field does not clear the message.
function hideErrorMessage(event) {
    if (document.getElementById("new-budget-item").value.length > 0) {
        document.getElementById("empty-category-error").classList.add("hidden");
    }
}