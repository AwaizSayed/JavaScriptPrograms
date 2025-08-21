//--------------------------------------------LINE-------------------------------------------
function line(p)
{
    console.log(`------------------------------------------${p}----------------------------------------`);
}
let data = require("./CRUD");

async function execute()
{

    //--------------------------------------CREATE---------------------------------------
    let c = await data.create({name:"Awaiz", position:"B.Tech CS", age:19, salary:2000000000}).catch((err)=>{console.log(err);});
    if(c)
    {
        line("CREATE");
        console.log(c);
        console.log(data.data,"\n\n");
    }
    let c1 = await data.create({name:"Zahir", position:"B.Tech CS", age:19, salary:23000000000}).catch((err)=>{console.log(err);});
    if(c)
    {
        console.log(c1);
        console.log(data.data,"\n\n");
    }

    //---------------------------------------UPDATE---------------------------------------
    let u = await data.update(2,{name:"Moin", position:"B.Tech IT"}).catch((err)=>{console.log("Error : " + err);});
    if(u)
    {
        line("UPDATE");
        console.log(u);
        console.log(data.data,"\n\n");
    }

    //----------------------------------------VIEW-----------------------------------------
    let v = await data.view(1).catch((err)=>{console.log("Error : " + err);});
    if(v)
    {
        line("VIEW");
        console.log(v);
        console.log("\n\n");
    }

    //-----------------------------------------DELETE---------------------------------------
    let d = await data.delte(2).catch((err)=>{console.log("Error : " + err);});
    if(d)
    {
        line("DELETE");
        console.log(d);
        console.log(data.data);
    }

}
execute();