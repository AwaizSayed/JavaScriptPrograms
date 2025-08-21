function totalSalary(salary)
{

    let sum = 0;
    for(let i of salary)
    {
        sum = sum + i;
    }
    return sum;

}

function highestSalary(salary)
{

    let high = 0;

    for(let i of salary)
    {
        if(high < i)
        {
            high = i;
        }
    }
    return high;

}

// console.log(highestSalary([200,300,400,100,250]));

module.exports = {
    totSal:totalSalary,
    highSal:highestSalary
};