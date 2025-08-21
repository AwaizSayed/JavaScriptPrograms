let company = {
    salary : 20000,
    dailyExpenses : 1000,
    getTotalExpenses : function()
    {
        return this.salary + (this.dailyExpenses * 30);
    } 
}

let totalExpense = company.getTotalExpenses();
console.log(totalExpense);

let yearlyExpense = totalExpense * 12;
console.log(yearlyExpense); 