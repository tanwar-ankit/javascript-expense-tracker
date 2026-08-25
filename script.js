let form_data = document.getElementById("expense_form")
let Expenses = JSON.parse(localStorage.getItem("Expenses")) || []
let edit_expense = null
let edit_row = null;
let table_data = document.getElementById("table_data")

form_data.addEventListener("submit", function (e) {

    e.preventDefault();
    console.log("submitted")
    let exp_title = document.getElementById("exp-title").value
    let exp_amount = Number(document.getElementById("exp-amount").value)
    let exp_category = document.getElementById("exp-category").value
    let exp_date = document.getElementById("exp-date").value
    
    if (
    exp_title.trim() === "" ||
    exp_amount <= 0 ||
    exp_category === "" ||
    exp_date === ""
) {
    alert("Please fill all fields");

    return;
}

    let Expense = {

        exp_title: exp_title,
        exp_amount: exp_amount,
        exp_category: exp_category,
        exp_date: exp_date

    }


    if (edit_expense === null) {

        Expenses.push(Expense);
        localStorage.setItem("Expenses", JSON.stringify(Expenses))
        render_expenses()

    }


    else {

        edit_expense.exp_title = exp_title;
        edit_expense.exp_amount = exp_amount;
        edit_expense.exp_category = exp_category;
        edit_expense.exp_date = exp_date;

        localStorage.setItem("Expenses", JSON.stringify(Expenses))

        render_expenses()
        edit_expense = null;
        edit_row = null;
        document.getElementById("add-btn").innerText = "Add Expense";

    }


    update_dashboard()
    update_expense_distribution();
    form_data.reset()

});


function total_expense() {

    let total = Expenses.reduce((sum, Expense) => {
        return sum + Expense.exp_amount;
    }, 0);

    console.log(total);
    return total;

}
function update_monthly_expense() {

    let currentDate = new Date();

    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    let monthly_total = Expenses
        .filter(expense => {
            let expenseDate = new Date(expense.exp_date);
            return expenseDate.getMonth() === currentMonth &&
                   expenseDate.getFullYear() === currentYear;

        })

        .reduce((sum, expense) => {
            return sum + expense.exp_amount;

        }, 0);
        return monthly_total


}

function update_dashboard() {
    let total = document.getElementById("total-expense")
    let total_exp = total_expense()
    total.innerText = `${total_exp}`;
    let entries = document.getElementById("total-entries")
    entries.innerHTML = Expenses.length
   let month =  document.getElementById("monthly-expense");
   let total_month  = update_monthly_expense()
   month.innerText = `${total_month}`

    


}


function update_expense_distribution() {

    let food_total = document.getElementById("food-total");
    let total_food_exp = Expenses
        .filter(expense => expense.exp_category === "Food")
        .reduce((sum, expense) => {
            return sum + expense.exp_amount;
        }, 0);

    food_total.innerText = `₹${total_food_exp}`;


    let travel_total = document.getElementById("travel-total")
    let total_travel_exp = Expenses
        .filter(expense => expense.exp_category === "Travel")
        .reduce((sum, expense) => {
            return sum + expense.exp_amount;

        }, 0);

    travel_total.innerText = `₹${total_travel_exp}`;


    let shopping_total = document.getElementById("shopping-total")
    let total_shopping_exp = Expenses

        .filter(expense => expense.exp_category === "Shopping")
        .reduce((sum, expense) => {
            return sum + expense.exp_amount;

        }, 0);

    shopping_total.innerText = `₹${total_shopping_exp}`;


    let bills_total = document.getElementById("bills-total")
    let total_bills_exp = Expenses
        .filter(expense => expense.exp_category === "Bills")
        .reduce((sum, expense) => {
            return sum + expense.exp_amount;

        }, 0);

    bills_total.innerText = `₹${total_bills_exp}`;

}


function render_expenses(expenselist = Expenses) {

    table_data.innerHTML = "";


    expenselist.forEach(function (Expense, index) {
        let row = document.createElement("tr");
        let titlecell = document.createElement("td");
        titlecell.innerText = Expense.exp_title;
        row.append(titlecell);


        let categorycell = document.createElement("td");
        categorycell.innerText = Expense.exp_category;
        row.append(categorycell);
        let amountcell = document.createElement("td");

        amountcell.innerText = Expense.exp_amount;
        row.append(amountcell);


        let datecell = document.createElement("td");
        datecell.innerText = Expense.exp_date;
        row.append(datecell);


        let del_button = document.createElement("td");
        let button = document.createElement("button");
        button.classList.add("delete-btn");
        button.type = "button";
        button.innerText = "Delete";
        del_button.append(button);
        row.append(del_button);

        button.addEventListener("click", function () {
            Expenses.splice(index, 1);
            localStorage.setItem("Expenses", JSON.stringify(Expenses));
            render_expenses();
            update_dashboard();
            update_expense_distribution();

        });

        let edit_button = document.createElement("td");
        let button2 = document.createElement("button");
        button2.classList.add("edit-btn");
        button2.type = "button";
        button2.innerText = "Edit";
        edit_button.append(button2);
        row.append(edit_button);


        table_data.append(row);


        button2.addEventListener("click", function (e) {

            e.preventDefault();
            edit_expense = Expense;
            edit_row = row;


            document.getElementById("exp-title").value = Expense.exp_title;
            document.getElementById("exp-amount").value = Expense.exp_amount;
            document.getElementById("exp-category").value = Expense.exp_category;
            document.getElementById("exp-date").value = Expense.exp_date;


            document.getElementById("add-btn").innerText = "Update Expense";


            document.getElementById("expense_form").scrollIntoView({
                behavior: "smooth",
                block: "center"

            });

        });


    })

}

render_expenses()
update_dashboard()
update_expense_distribution()

let search_Expense = document.getElementById("search-Expense");

search_Expense.addEventListener("keydown", function (e) {

    if (e.key == "Enter") {

        let search = search_Expense.value.toLowerCase();

        if (search === "") {
            table_data.innerHTML = "";
            render_expenses()
            return;
        }

        let filtered_expense = Expenses.filter(function (Expense) {

            return (
                Expense.exp_title.toLowerCase().includes(search) 
            );

        });

        table_data.innerHTML = "";
        
        render_expenses(filtered_expense);
    }

});