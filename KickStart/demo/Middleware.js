let express = require("express");
let app = express();
let empList = [];

app.use(express.json());

app.get("/user/:id",(req,res)=>{

    let strId = req.params.id;
    let intId = parseInt(strId);
    let strIdCheck = intId.toString();

    if(strId != strIdCheck)
    {
        return res.send("Please pass proper data.")
    }
    if(typeof(empList[intId - 1]) != "object")
    {
        return res.send("There is no data for requested id");
    }

    let current = empList[intId - 1];
    return res.send(current);

});

app.post("/user",(req,res)=>{

    if(typeof(req.body.name) != "string")
    {
        return res.send("Please pass proper name.");
    }

    let id = empList.length + 1;
    return res.send();
    req.body.id = id;
    empList.push(req.body);
    return res.send(req.body);

});

app.listen(3035,()=>{
    
    console.log("Active.....");
    
});

// post put -> qparams,params,body
// get      -> qparams,params,body
// put      -> params
//number and undefined type of data cannot be send in res.send()