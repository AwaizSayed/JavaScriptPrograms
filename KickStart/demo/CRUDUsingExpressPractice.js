//-----------------------------------------IMPORT-----------------------------------------
let express = require("express");

//-----------------------------------------INITIALIZE-----------------------------------------
let app = express();

//-----------------------------------------MIDDLEWARE-----------------------------------------
app.use(express.json());

//-----------------------------------------empList ARRAY-----------------------------------------
let empList = [];

//-----------------------------------------ROUTING-----------------------------------------
//-----------------------------------------CREATE-----------------------------------------
app.post("/user/create",(req,res)=>{

    let data = req.body;        //taking data which is passed

    //validating data
    if(typeof(data) != "object")
    {
        return res.send("Please pass proper data");
    }

    //looping array to get first element of it
    for(let i in data)
    {
        var ArrayEle = data[i];
        break;
    }

    //-----Adding Data in bulk-----
    //validating array or data's of array
    if(Array.isArray(data) || typeof(ArrayEle) == "object")
    {
        //looping array
        for(let i in data)
        {

            let errmsg = "";       //error messenge saver

            //validating element of array
            if(typeof(data[i]) != "object")
            {
                errmsg = "Please pass proper data at " + data[i] + ".";
                return res.send(errmsg);
            }

            //validating name
            if(typeof(data[i].name) != "string")
            {
                errmsg = "Please pass proper name at " + data[i] + ".";
                return res.send(errmsg);
            }

            //validating age
            if(typeof(data[i].age) != "number")
            {
                errmsg = "Please pass proper age at " + data[i] + ".";
                return res.send(errmsg);
            }

            //validating salary
            if(typeof(data[i].salary) != "number")
            {
                errmsg = "Please pass proper salary at " + data[i] + ".";
                return res.send(errmsg);
            }

            //validating role
            if(typeof(data[i].role) != "string")
            {
                errmsg = "Please pass proper role at " + data[i] + ".";
                return res.send(errmsg);
            }

            data[i].id = empList.length + 1;
            empList.push(data[i]); 

        }

        return res.send("Bulk Data has been added successfully.");

    }

    //validating name
    if(typeof(data.name) != "string")
    {
        return res.send("Please pass proper name");
    }

    //validating age
    if(typeof(data.age) != "number")
    {
        return res.send("Please pass proper age");
    }

    //validating salary
    if(typeof(data.salary) != "number")
    {
        return res.send("Please pass proper salary");
    }

    //validating role
    if(typeof(data.role) != "string")
    {
        return res.send("pleae pass proper role");
    }

    req.body.id = empList.length + 1;       //setting id for data
    empList.push(req.body);     //adding data in empList array
    return res.send("Data has been added successfully");

});

//-----------------------------------------UPDATE-----------------------------------------
app.put("/user/update/:id",(req,res)=>{

    let pureid = req.params.id;       //taking id which is passed
    
    //validating id
    let id = parseInt(req.params.id);      //converting pureid to Number(integer)
    let strid = id.toString();      //converting id to string for validating it    
    if(pureid != strid)
    {
        return res.send("Please pass proper id");
    }
    if(typeof(id) != "number")
    {
        return res.send("Please pass proper id");
    }
    if(typeof(empList[id - 1]) != "object")
    {
        return res.send("No data is present at requested id");
    }

    let data = req.body;        //taking data which is passed
    let current  = empList[id - 1];
    let msg = "";

    //validating and updating name
    if(typeof(data.name) == "string")
    {
        current.name = data.name;
        msg = "name";
    }

    //validating and updating age
    if(typeof(data.age) == "number")
    {
        current.age = data.age;
        msg = msg + " " + "age";
    }

    //validating and updating salary
    if(typeof(data.salary) == "number")
    {
        current.salary = data.salary;
        msg = msg + " " + "salary";
    }

    //validating and updating role
    if(typeof(data.role) == "string")
    {
        current.role = data.role;
        msg = msg + " " + "role";
    }

    if(msg == "")
    {
        return res.send("Please pass any data to be updated");
    }

    msg = msg + " " + "has been updated successfully";
    empList[id - 1] = current;
    return res.send(msg);


});

//-----------------------------------------READ-----------------------------------------
app.get("/user/read/:id",(req,res)=>{

    let pureid = req.params.id       //taking id which is passed

    //id validation
    let id = parseInt(req.params.id);       //converting pureid to Number(integer)
    let strid = id.toString();      //converting id to string for validating it
    if(pureid != strid)
    {
        return res.send("Please pass proper id");
    }
    if(typeof(id) != "number")
    {
        return res.send("Please pass proper id");
    }
    if(typeof(empList[id - 1]) != "object")
    {
        return res.send("There is no data at requested id");
    }

    //returning data
    return res.send(empList[id -1]);        

});

//-----------------------------------------READ ALL-----------------------------------------
app.get("/user/readAll",(req,res)=>{

    return res.send(empList);

});

//-----------------------------------------DELETE-----------------------------------------
app.delete("/user/delete/:id",(req,res) => {

    let pureid = req.params.id;       //taking id which is passed

    //validating number
    let id = parseInt(req.params.id);       //converting pureid to Number(Integer)
    let strid = id.toString();      //converting id to string for validating it
    if(strid != pureid)
    {
        return res.send("Please pass proper id");
    }
    if(typeof(id) != "number")
    {
        return res.send("please pass proper id");
    }
    if(typeof(empList[id - 1]) != "object")
    {
        return res.send("There is no data for requested id");
    }

    delete empList[id - 1];
    return res.send("data has been deleted successfully");



});

//-----------------------------------------SERVER-----------------------------------------
app.listen(3049,()=>{
    console.log("Server is Strated Successfully.......");
});