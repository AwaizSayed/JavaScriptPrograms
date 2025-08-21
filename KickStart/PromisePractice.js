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

//-------------------------------------CALLING CREATE/ADD-----------------------------------
//Adding data 1
create({name:"Awaiz",age:19,salary:200000000}).then((d)=>{

    //Giving indication which method is to be executed
    line("CREATE/ADD");

    //Displaying message
    console.log(d["msg"]);

    //Displaying elements till this data is added
    for(let i of emp)
    {
        if(i["id"] > d["i"])
        {
            break;
        }
        console.log(i);
    }

    //Leaving line after data is displayed
    console.log("\n");


}).catch((e)=>{

    line("CREATE/ADD");
    console.log(e);

});

//Adding data 2
create({name:"Faizan",age:18,salary:980000000}).then((d)=>{

    //Displaying message
    console.log(d["msg"]);

    //displaying elements till this data is added
    for(let i of emp)
    {
        if(i["id"] > d["i"])
        {
            break;
        }
        console.log(i);
    }

    //Leaving line after data is displayed
    console.log("\n");

}).catch((e)=>{

    console.log(e);
    
});

//Adding data 3
create({name:"Aqib",age:20,salary:3400000000}).then((d)=>{

    //displaying message
    console.log(d["msg"]);

    //displaying elements till this data is added
    for(let i of emp)
    {

        if(i["id"] > d["i"])
        {
            break;
        }
        console.log(i);

    }

    //Leaving some space after data is displayed
    console.log("\n");

}).catch((e)=>{

    console.log(e);
    console.log(emp);

});

//Adding data 4
create({name:"Mohsin",age:21,salary:120000000}).then((d)=>{

    //Displaying message
    console.log(d["msg"]);

    //Displaying elements of Array till this data is Added
    for(let i of emp)
    {

        if(i["id"] > d["i"])
        {
            break;
        }
        console.log(i);

    }

    //leaving line after data is displayed
    console.log("\n");

}).catch((e)=>{

    console.log(e);

});

//Adding data 5
create({name:"Riaz",age:22,salary:560000000}).then((d)=>{

    //Displaying message
    console.log(d["msg"]);

    //Displaying Elements of Array till this data is added
    for(let i of emp)
    {

        if(i["id"] > d["i"])
        {

            break;

        }

        console.log(i)

    }

    //Leaving lines after data is displayed
    console.log("\n\n");

}).catch((e)=>{

    console.log(e);
    console.log("\n");

});

//--------------------------------------CALLING READ/VIEW------------------------------------
read(3).then((d)=>{

    //Indicating which function is to be executed
    line("READ/VIEW");

    //displaying data
    console.log(d);

    //Leaving lines after data is displayed
    console.log("\n\n");

}).catch((e)=>{

    console.log(e);

});

//---------------------------------------CALLING VIEW ALL-------------------------------------
viewAll().then((d)=>{

    //Indicating which method is to be executed
    line("VIEW ALL");

    //Displaying data
    console.log(d);

    //Leaving lines after data is displayed
    console.log("\n\n"); 


}).catch((e) => {

    console.log(e);

});

//----------------------------------------CALLING UPDATE----------------------------------------
update(3,{name:"Albaz"}).then((d)=>{

    //Indicating which method is to be executed
    line("UPDATE");

    //Displaying message
    console.log(d);

    //Displaying Elements
    console.log(emp);

    //Leaving lines after data is displayed
    console.log("\n\n");

}).catch((e)=>{

    //Displaying error
    console.log(e);

});

//---------------------------------------CALLING DELETE-----------------------------------------------
del(4).then((d)=>{

    //Indicating function that to be executed
    line("DELETE");

    //Displaying message
    console.log(d);

    //Displaying elements of Array
    console.log(emp);

}).catch((e) => {

    //Displaying error message
    console.log(e);

});
