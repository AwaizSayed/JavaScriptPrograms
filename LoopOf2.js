let employees = [{Name:"Awaiz",Salary:1000,Age:18},{Name:"Mosin",Salary:1200,age:20},{Name:"Ayan",Salary:1100,age:19}];

let salary = 0;

for(let i of employees)
{

    // console.log(i);
    // console.log(i.Salary);
    salary = salary + i.Salary;

}

console.log(salary);