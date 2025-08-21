function total(salary)
{
    return new Promise((res,rej)=>{
        if(typeof(salary)!="object")
        {
            rej("Please provide with an array");
        }
        tot = 0
        for(let i of salary)
        {
            tot = tot + i;
        }
        res(tot);
    });
}
total([200,500,600,300]).then((data)=>{console.log(data)})

function highest(salary)
{
    return new Promise((res,rej)=>{if(typeof(salary)!="object")
    {
        rej("please provide with an array");
    }
    high = 0;
    for(let i of salary)
    {
        if(high<i)
        {
            high = i;
        }
    }
    res(high)});
}
highest([300,500,200,400]).then((data)=>{console.log(data)});

function process()
{
    let salaries = [200,300,100,500,400];
    total(salaries).then((data)=>{
        console.log(data);
        highest(salaries).then((high)=>{
            console.log(high);
        }).catch((err)=>{console.log(err)})
    }).catch((errr)=>{console.log(errr)});
}
process();