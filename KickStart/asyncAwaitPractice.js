//---------------------------------LINE-------------------------------------------
function line(arg)
{
    console.log(`--------------------------${arg}--------------------------`);
}

//-------------------------------------EMPLOYEE ARRAY------------------------------
emp = [];

//--------------------------------CREATE/ADD-----------------------------------------
function create(data)
{
    return new Promise((res,rej)=>{

        //Object Validation
        if(typeof(data) != "object")
        {
            rej("please provide an object with required data.")
        }

        //Name Validation
        if(typeof(data["name"]) != "string")
        {
            rej("Please provide name key with its value.");
        }

        //Salary Validation
        if(typeof(data["salary"]) != "number")
        {
            rej("please provide salary key with its value.");
        }

        //Age Validation
        if(typeof(data["age"]) != "number")
        {
            rej("Please provide age key with its value.");
        }

        //Adding id in date
        id = emp.length + 1
        data["id"] = id;

        emp[emp.length] = data;
        res({msg:"Data has been Successfully Added.", i:id});

    });
}

//--------------------------------------READ/VIEW-------------------------------------------
function read(id)
{

    return new Promise((res,rej)=>{

        if(!Number.isInteger(id) || id < 1 )
        {
            rej("Please pass a proper id.")
        }
        res(emp[id]);


    });

}

//-------------------------------------VIEW ALL----------------------------------------------
function viewAll()
{

    return new Promise((res,rej)=>{

        res(emp);

    }); 

}

//---------------------------------------UPDATE------------------------------------------------
function update(id,data)
{

    return new Promise((res,rej)=>{

        flag = false;

        if(typeof(data) != "object")
        {
            rej("Please provide proper data");
        }

        if(!Number.isInteger(id) || id < 1)
        {
            rej("Please provide proper id.");
        }

        if(typeof(emp[id - 1]) != "object")
        {
            rej("There is no existing data that to be updated.")
        }

        if(typeof(data["name"]) == "string")
        {
            emp[id - 1]["name"] = data["name"];
            flag = true;
        }

        if(typeof(data["age"]) == "number")
        {
            emp[id - 1]["age"] = data["age"];
            flag = true;
        }

        if(typeof(data["salary"]) == "number")
        {
            emp[id - 1]["salary"] = data["salary"];
            flag = true;
        }

        if(flag == false)
        {
            rej("Please pass proper Keys and its values to update data.");
        }

        res("Data is successfully Updated");

    });

}

//------------------------------------------DELETE------------------------------------------
function del(id)
{

    return new Promise((res,rej)=>{

        if(!Number.isInteger(id) || id < 1)
        {
            rej("Please pass proper id to delete data.")
        }
        if(typeof(emp[id - 1]) != "object")
        {
            rej("There is no data that to be deleted.");
        }

        delete emp[id - 1];
        res("Data is deleted Successfully");

    });

}

//Creating Async Function
async function execute()
{

    //-------------------------------------CALLING CREATE/ADD-----------------------------------
    //-------------------------Adding data 1-----------------------
    let ad1 = await create({name:"Awaiz",age:19,salary:200000000}).catch((e)=>{

        line("CREATE/ADD");
        console.log(e);

    });
    //Giving indication which method is to be executed
    line("CREATE/ADD");

    //Displaying message
    console.log(ad1["msg"]);

    //Displaying elements till this data is added
    for(let i of emp)
    {
        if(i["id"] > ad1["i"])
        {
            break;
        }
        console.log(i);
    }

    //Leaving line after data is displayed
    console.log("\n");

    //------------------------Adding data 2---------------------
    let ad2 = await create({name:"Faizan",age:18,salary:980000000}).catch((e)=>{

        console.log(e);

    });

    //Displaying message
    console.log(ad2["msg"]);

    //displaying elements till this data is added
    for(let i of emp)
    {
        if(i["id"] > ad2["i"])
        {
            break;
        }
        console.log(i);
    }

    //Leaving line after data is displayed
    console.log("\n");


    //------------------Adding data 3------------------
    let ad3 = await create({name:"Aqib",age:20,salary:3400000000}).catch((e)=>{

        console.log(e);
        console.log(emp);

    });

    //displaying message
    console.log(ad3["msg"]);

    //displaying elements till this data is added
    for(let i of emp)
    {

        if(i["id"] > ad3["i"])
        {
            break;
        }
        console.log(i);

    }

    //Leaving some space after data is displayed
    console.log("\n");

    //------------------------Adding data 4------------------------
    let ad4 = await create({name:"Mohsin",age:21,salary:120000000}).catch((e)=>{

        console.log(e);

    });

    //Displaying message
    console.log(ad4["msg"]);

    //Displaying elements of Array till this data is Added
    for(let i of emp)
    {

        if(i["id"] > ad4["i"])
        {
            break;
        }
        console.log(i);

    }

    //leaving line after data is displayed
    console.log("\n");

    //-----------------------------Adding data 5-----------------------------
    let ad5 = await create({name:"Riaz",age:22,salary:560000000}).catch((e)=>{

        console.log(e);
        console.log("\n");

    });

    //Displaying message
    console.log(ad5["msg"]);

    //Displaying Elements of Array till this data is added
    for(let i of emp)
    {

        if(i["id"] > ad5["i"])
        {

            break;

        }

        console.log(i)

    }

    //Leaving lines after data is displayed
    console.log("\n\n");

    //--------------------------------------CALLING READ/VIEW------------------------------------
    let rd = await read(3).catch((e)=>{

        console.log(e);

    });

    //Indicating which function is to be executed
    line("READ/VIEW");

    //displaying data
    console.log(rd);

    //Leaving lines after data is displayed
    console.log("\n\n");

    //---------------------------------------CALLING VIEW ALL-------------------------------------
    let vl = await viewAll().catch((e) => {

        console.log(e);

    });

    //Indicating which method is to be executed
    line("VIEW ALL");

    //Displaying data
    console.log(vl);

    //Leaving lines after data is displayed
    console.log("\n\n");

    //----------------------------------------CALLING UPDATE----------------------------------------
    let upd = await update(3,{name:"Albaz"}).catch((e)=>{

        //Displaying error
        console.log(e);

    });

    //Indicating which method is to be executed
    line("UPDATE");

    //Displaying message
    console.log(upd);

    //Displaying Elements
    console.log(emp);

    //Leaving lines after data is displayed
    console.log("\n\n");

    //---------------------------------------CALLING DELETE-----------------------------------------------
    let dlt = await del(4).catch((e) => {

        //Displaying error message
        console.log(e);

    });
    //Indicating function that to be executed
    line("DELETE");

    //Displaying message
    console.log(dlt);

    //Displaying elements of Array
    console.log(emp);

}
execute();
