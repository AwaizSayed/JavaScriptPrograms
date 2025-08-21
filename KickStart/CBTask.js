let employees = [];
//-------------------------------------ADD EMPLOYEES---------------------------------------------
function addEmployees(details,cb)
{

    setTimeout(()=>
    {
        if(typeof(details) != "object")
        {
            return cb("Please provide details");
        }
        if(typeof(details.n) != "string")
        {
            return cb("Please provide name as String");
        }
        if(typeof(details.s) != "number")
        {
            return cb("provide Salary");
        }
        if(typeof(details.age) != "number")
        {
            return cb("Provide age");
        }
        let id = employees.length + 1;
        details["id"] = id;
        employees.push(details);
        return cb(null,details);

    }
    ,2000)

}

//------------------------------------------REMOVE EMPLOYEES-----------------------------------------
function removeEmployees(id,cb)
{

    setTimeout(()=>
    {
        if(Number.isInteger(id) || id>0)
        {
            let get = employees[id - 1];
            if(!get)
            {
                return cb("No data is present on id "+id);
            }
            delete employees[id - 1];
            return cb(null,"Id " +id+" is Successfully removed.");
        }
        else
        {
            return cb("Please provide an id properly.");
        }

    },3000)

}

//----------------------------------------VIEW DETAILS----------------------------------------------------
function view_detail(id,cb)
{
    setTimeout(() => {
        if(Number.isInteger(id) || id>0)
        {
            let get = employees[id - 1];
            if(!get)
            {
                return cb("No data is present on id "+id);
            }
            return cb(null,employees[id - 1]);
        }
        else
        {
            return cb("Please provide an id properly")
        }
    },4000);
}

//---------------------------------------------VIEW ALL--------------------------------------------------
function view_all(cb)
{
    setTimeout(()=>{

        let d = [];
        let c = 0;
        for(let i of employees)
        {
            d[c] = i;
            c++; 
        }
        return cb(null,d);

    },5000);
}
//--------------------------------------UPDATE----------------------------------------------------------
function updateEmployees(id,data,cb)
{

    setTimeout(()=>{

        if(id<1 || !Number.isInteger(id))
        {
            return cb("Please pass proper id");
        }

        let get = id - 1;
        data["id"] = get;
        if(!employees[get])
        {
            return cb("No data is present at id "+id);
        }

        //------nameValidation--------
        if( data.n &&typeof(data.n) == "string")
        {
            employees[get]["n"] = data.n;
            console.log("name is Updated to "+data.n);
        }
        else if(data.n &&  typeof(data.n)!="string" )
        {
            return(cb("Please pass name properly"));
        }

        //-----salaryValidation--------
        if(data.s && typeof(data.s)=="number")
        {
            employees[get]["s"] = data.s;  
        }
        else if(data.s && typeof(data.s)!="number")
        {
            return(cb("please pass salary properly"));
        }

        //------ageValidation----------
        if(data.age && typeof(data.age) == "number")
        {
            employees[get]["age"] = data.age;
        }
        else if(data.age && typeof(data.age) != "number")
        {
            return(cb("please pass age properly"));
        }
    
    
        return(cb(null,"Data is updated successfully\n",employees[get]));

    },6000);

}

//----------------------------------------------CALLING ADD EMPLOYEES--------------------------------------
addEmployees({n:"Awaiz",s:12000000,age:19},(err,data)=>{
    console.log("\n\n--------------------Add-------------------------");
    if(err)
    {
        return console.log(err);
    }
    console.log(data);
});
addEmployees({n:"Yaqub", s:2300000, age:21},(err,data)=>
{
    if(err)
    {
        return console.log(err);
    }
    console.log(data);
});
addEmployees({n:"Mohsin",s:4500000,age:23},(err,data)=>
{
    if(err)
    {
        return console.log(err)
    }
    console.log(data);
});
addEmployees({n:"Faizan",s:43000000,age:20},(err,data)=>
{
    if(err)
    {
        return console.log(err);
    }
    console.log(data);
});


//-------------------------------------------CALLING REMOVE EMPLOYEES------------------------------------
removeEmployees(2,(err,data)=>
{
    console.log("\n\n---------------------Removing-----------------------");
    if(err)
    {
        return console.log(err);
    }
    console.log(data);
    console.log(employees);
});
removeEmployees(2,(err,data) =>{

    if(err)
    {
        return console.log(err);
    }
    console.log(data);

});


//--------------------------------------------CALLING VIEW DETAILS--------------------------------------------
view_detail(3,(err,data)=>
{
    console.log("\n\n---------------------View Details----------------------");
    if(err)
    {
        return console.log(err)
    }
    console.log(data);
});
view_detail(2,(err,data)=>{

    if(err)
    {
        return console.log(err);
    }
    console.log(data);

});


//-----------------------------------------------CALLING VIEW ALL---------------------------------------------------
view_all((err,data)=>
{
    console.log("\n\n-----------------------View All-------------------------");
    if(err)
    {
        return console.log(err);
    }
    console.log(data);

});

//---------------------------------------------CALLING UPDATE--------------------------------------------
updateEmployees(3,{age:21,n :"hm"},(err,data)=>{

    console.log("\n\n-----------------------------Update---------------------------");
    if(err)
    {
        return console.log(err);
    }
    console.log(data);
    console.log(employees);

});

//Cannot work on undefined Array key.
//All data must be passed as previous(not making any changes).
//Increasing LOC.