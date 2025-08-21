let employees = [{Name:"Awaiz",Salary:1000,age:18},{Name:"Mosin",Salary:1200,age:20},{Name:"Ayan",Salary:1100,age:19}];
let highest = 0;
for(let i of employees)
{

    if(highest < i.Salary)
    {

        highest = i.Salary

    }

}

console.log(highest);