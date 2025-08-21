function total(salary)
{
    return new Promise((rex,rej)=>{
        if(typeof(salary)!="object")
        {
            rej("Please provide an Array");
        }
        let total = 0
        for(let i of salary)
        {
            total = total + i;
        }
        rex(total);
    });
}

let tot = total([200,500,100,400]);
tot.then((data)=>{console.log(data);});
tot.catch((err)=>{console.log(err)});

function highest(salary)
{
    return new Promise((res,rej)=>{
        if(typeof(salary)!="object")
        {
            rej("Please provide an Array");
        }
        high = 0;
        for(let i of salary)
        {
            if(i>high)
            {
                high = i;
            }
        }
        res(high);
    });
}

let high1 = highest([200,300,500,400]);
high1.then((data)=>{console.log(data);});
high1.catch((err)=>{console.log(err);});

function lowest(salary)
{
    return new Promise((res,rej)=>{
        if(typeof(salary)!="object")
        {
            rej("Please provide an array");
        }
        low = salary[0];
        for(let i of salary)
        {
            if(low>i)
            {
                low = i;
            }
        }
        res(low);
    });
}
let low1 = lowest([200,300,100,500,250]);
low1.then((data)=>{console.log(data)});
low1.catch((err)=>{console.log(err)});