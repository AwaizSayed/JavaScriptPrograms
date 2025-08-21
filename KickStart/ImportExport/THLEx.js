let salary = require("./THLIm");
let Salaries = [1000,1500,500,100,5000,1200,1300,2000];

async function execute()
{ 

    //------------------------------------TOTAL--------------------------------------
    let a = await salary.total(Salaries).catch((err)=>{console.log("Error : ",err);});
    if(a)
    {
        console.log(a);
    }

    //------------------------------------HIGHEST------------------------------------
    let h = await salary.high(Salaries).catch((err)=>{console.log("Error : ",err);});
    if(h)
    {
        console.log(h);
    }

    //-------------------------------------LOWEST-------------------------------------
    let l = await salary.low(Salaries).catch((err)=>{console.log("Error : ",err);});
    if(l)
    {
        console.log(l);
    }

}
execute();
