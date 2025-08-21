let employees = [1000,2000,800,1500];
let lowest = employees[0];

for(let i in employees)
{
    if(lowest > employees[i] )
    {
        lowest = employees[i];
    }
}
console.log(lowest);