let express = require("express");
let app = express();

let empList = [{name : "Awaiz",age : 19,salary : 250000000,role : "Backend developer"},{name : "Mohsin",age : 20,salary : 1010000000,role : "Backend Developer" },{name : "Nasim",age : 25,salary : 1020000000,role : "Manager" },{name : "Samir",age : 21,salary : 1050000000,role : "Frontend Developer"},{name : "Waqar",age : 21,salary : 1100000000,role : "Mobile Application developer(I phone)"},{name : "Salman",age : 21,salary : 1150000000,role : "Mobile Application developer(Android)"}];

app.delete("/user/:id",(req,res)=>{

    // res.send(empList);
    let id = parseInt(req.params.id);
    // let rtn = empList;

    if(typeof(id) != "number")
    {
        return res.send("Please pass proper id");
    }
    
    if(typeof(empList[id - 1]) != "object")
    {
        return res.send("There is no data at requested id.");
    }
    delete empList[id - 1];

    // rtn = rtn + "Id is deleted successfully" + empList;
    return res.send("Id is deleted successfully");

});

app.listen(3045,()=>{console.log("Active.......");});

