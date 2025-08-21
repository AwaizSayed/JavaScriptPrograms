let employees = [1000,2000,3000,500 ];
let gate = true;
let temp = 0;

for(let i of employees)
{

    if(gate == true)
    {
        temp = i;
        gate = false;
    }

    if(temp > i)
    {
        temp = i;
    }

}

console.log(temp);