
let crud = require("./CRUD");

async function execute()
{
    let c3 = await crud.create({name:"Albaz", positiion1:"UI/UX Developer", age:23, salary:6700000000}).catch((err)=>{console.log("Error : ",err);});
    if(c3)
    {
        console.log(c3);        //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }
    console.log(crud.data)
}

execute();

function ne(){
    return new Promise((res,rej)=>{
        res("h1")
        console.log("h2")
        rej("h3")
    })
}

ne().then((data)=>{
    console.log("data",data)
}).catch((e)=>{ console.log("eroor",e) })