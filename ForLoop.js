let employees = [1000,2000,3000];

let temp = 0;
for(let i of employees)
{
    //temp = i;
    if(temp < i)
    {
        temp = i;
    }
    //console.log(i);
}

console.log(temp);