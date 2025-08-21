class Employees
{
    #Salary = [];
    #company = "";

    constructor(salary,name)
    {

        this.#Salary = salary;
        this.#company = name;

    }

    highestSalary()
    {

        let high = 0;
        for(let i of this.#Salary)
        {
            if(high <= i)
            {
                high = i;
            }
        }

        return high;

    }

    static greet()
    {
        return "Hello";
    }
}

let TCS = new Employees([1000,1500,500],"TCS");
// console.log(TCS.#Salary);
console.log(TCS.company);
TCS.company = "EDUWIZ";
console.log(TCS.company);
let highest = TCS.highestSalary();
console.log(highest);
// console.log(TCS.greet());
console.log(Employees.greet());
