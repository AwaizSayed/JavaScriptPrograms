//------------------------------LINE-----------------------------------
function line(data)
{
    console.log(`---------------------------${data}----------------------------`);
}

//------------------------------TOTAL----------------------------------
function total(salary)
{
    return new Promise((res,rej)=>{
        if(!Array.isArray(salary))
        {
            rej("Please pass salarys in Array.");
        }
        var tot = 0;
        for(let i of salary)
        {
            if(typeof(i) != "number")
            {
                rej("please pass a proper salarys in Number.");
            }
            tot = tot + i;
        }
        res(tot);
    });
}

//-----------------------------LOWEST------------------------------------
function lowest(salary)
{
    return new Promise((res,rej)=>{
        if(!Array.isArray(salary))
        {
            rej("Please pass salarys in Array.");
        }
        if(typeof(salary[0]) != "number")
        {
            rej("Please pass salarys in Number.");
        }
        low = salary[0];
        for(let i of salary)
        {
            if(typeof(i) != "number")
            {
                rej("Please pass salarys in Number.")
            }
            if(low > i)
            {
                low = i;
            }
        }
        res(low);

    });
}

//-------------------------------HIGHEST-----------------------------------
function highest(salary)
{
    return new Promise((res,rej)=>{
        if(!Array.isArray(salary))
        {
            rej("Please pass Salarys in Array.");
        }
        if(typeof(salary[0]) != "number")
        {
            rej("Please pass Salarys in Number.")
        }
        high = salary[0];
        for(let i of salary)
        {
            if(typeof(i) != "number")
            {
                rej("Please pass Salarys in Number.");
            }
            if(high<i)
            {
                high = i;
            }
        }
        res(high);

    });
}

//-----------------------------SALARY ARRAY--------------------------------
salary = [1200,3000,1000,500,1500,6800,4000,6000,5500];

//-----------------------------CALLING TOTAL-------------------------------
let totalData = total(salary);
totalData.then((d1)=>{
    line("Total Salary");
    console.log(d1 , "\n");
}).catch((e1)=>{
    line("Total Salary");
    console.log(e1 , "\n");
});

//-----------------------------CALLING LOWEST--------------------------------
let lowestData = lowest(salary);
lowestData.then((d1)=>{
    line("LOWEST");
    console.log(d1 , "\n");
}).catch((e1)=>{
    line("LOWEST");
    console.log(e1 , "\n");
});

//-----------------------------CALLING HIGHEST----------------------------------
let highestData = highest(salary);
highestData.then((d1)=>{
    line("HIGHEST");
    console.log(d1 , "\n");
}).catch((e1)=>{
    line("HIGHEST");
    console.log(e1 , "\n");
});