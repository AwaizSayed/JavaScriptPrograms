let express = require("express");
let app = express();
let empList = [{name:"Awaiz",age:19,salary:2000000000,role:"Backend Developer"}];

app.get("/user/:id",(req,res)=>{

    let id = parseInt(req.params.id);
    console.log(req.params.id);
    console.log(typeof(req.params.id));
    
    //id Validation
    if(!id)
    {
        return res.send("Please provide id.");
    }
    if(typeof(empList[id-1]) != "object")
    {
        return res.send("Requested id does'nt exist.")
    }

    let current = empList[req.params.id - 1];
    return res.send(current);


});

app.listen(3057,()=>{

    console.log("Currently active.........");

});