//xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx---ERROR ALERT---xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

let line = require("./line");
let crud = require("./CRUD");

async function execute()
{

    //-----------------------------------------CREATE-----------------------------------------
    line.line("CREATE");        //displaying which function is being executed

    //-----------------------------------------adding data 1-----------------------------------------
    let c = await crud.create({name:"Awaiz", position:"Backend Developer", age:19, salary:2000000000}).catch((err)=>{console.log("Error : ",err);});
    if(c)
    {
        console.log(c);         //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------adding data 2-----------------------------------------
    let c1 = await crud.create({name:"Mohsin", position:"Frontend Developer", age:19, salary:3000000000}).catch((err)=>{console.log("Error : ",err);});
    if(c1)
    {
        console.log(c1);        //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------adding data 3-----------------------------------------
    let c2 = await crud.create({name:"Riaz", position:"Backend Developer", age:21, salary:4500000000}).catch((err)=>{console.log("Error : ",err);});
    if(c2)
    {
        console.log(c2);        //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------adding data 4-----------------------------------------
    let c3 = await crud.create({name:"Albaz", position:"UI/UX Developer", age:23, salary:6700000000}).catch((err)=>{console.log("Error : ",err);});
    if(c3)
    {
        console.log(c3);        //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------adding data 5-----------------------------------------
    let c4 = await crud.create({name:"Waqar", position:"Mobile application developer", age:21, salary:8000000000}).catch((err)=>{console.log("Error : ",err);});
    if(c4)
    {
        console.log(c4);        //displaying message
        console.log(crud.data); //displaying data
        console.log("\n\n");    //leaving two lines after data is displayed
    }

    //-----------------------------------------UPDATE-----------------------------------------
    line.line("UPDATE");        //displaying which function is being executed

    //-----------------------------------------Updating data 3-----------------------------------------
    let u = await crud.update(3,{name:"Aayan", age:20}).catch((err)=>{console.log("Error : ",err);});
    if(u)
    {
        console.log(u);         //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------updating data 2-----------------------------------------
    let u1 = await crud.update(2,{name:"Asif", age:22, salary:5000000000}).catch((err)=>{console.log("Error : ",err);});
    if(u1)
    {
        console.log(u1);        //displaying message
        console.log(crud.data); //displaying data
        console.log("\n\n");    //leaving two lines after data is displayed
    }

    //-----------------------------------------READ-----------------------------------------
    line.line("READ");          //displaying which function is being executed

    //-----------------------------------------Reading data 1-----------------------------------------
    let r = await crud.view(1).catch((err)=>{console.log("Error : ",err);});
    if(r)
    {
        console.log(r);         //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------Reading data 5-----------------------------------------
    let r1 = await crud.view(5).catch((err)=>{console.log("Error : ",err);});
    if(r1)
    {
        console.log(r1);        //displaying data
        console.log("\n\n");    //leaving two lines after data is displayed
    }

    //-----------------------------------------DELETE-----------------------------------------
    line.line("DELETE");        //displaying which function is being executed

    //-----------------------------------------deleting data 3-----------------------------------------
    let d = await crud.delte(3).catch((err)=>{console.log("Error : ",err);});
    if(d)
    {
        console.log(d);         //displaying message
        console.log(crud.data); //displaying data
        console.log("\n");      //leaving a line after data is displayed
    }

    //-----------------------------------------deleting data 5-----------------------------------------
    let d1 = await crud.delte(5).catch((err)=>{console.log("Error : ",err);});
    if(d1)
    {
        console.log(d1);        //displaying message
        console.log(crud.data); //displaying data
    }



}

execute();