let express = require("express");
let app = express();
let empList = [];
app.use(express.json());

//-----------------------------------------CREATE-----------------------------------------
//name,age,salary,role
app.post("/user/create",(req,res)=>{

    // // testing part
    // // console.log(req.body);

    // let obj = req.body;
    // let str = obj.toString();
    // console.log(typeof(str));
    // let spl = str.split("},");
    // // console.log(spl[0]);
    // let a = 1;
    // for(let i in req.body)
    // {
    //     console.log(a);
    //     console.log(req.body[i]);
    //     a++;
    // }
    // // console.log(req.body);

    for(let i in req.body)
    {
        // console.log(req.body[i]["name"]);
        let current = req.body[i];
        // let convert = JSON.parse(convert);
        // console.log(current);

        //name validation
        if(typeof(current["name"]) != "string")
        {
            return res.send("Please pass proper name.");
        }

        //age validation
        if(typeof(current["age"]) != "number")
        {
            return res.send("Please pass age properly.");
        }

        //salary validation
        if(typeof(current["salary"]) != "number")
        {
            return res.send("Please pass proper salary.");
        }

        //role validation
        if(typeof(current["role"]) != "string")
        {
            return res.send("Please pass role properly.");
        }

        let id = empList.length + 1;
        current["id"] = id;
        empList.push(current);
    }
    return res.send(empList);

});

//-----------------------------------------READ-----------------------------------------\
app.get("/user/read/:id",(req,res)=>{

    //id datatype conversion
    let strId = req.params.id;
    let intId = parseInt(strId);
    let intStrId = intId.toString();

    //id validation
    if(strId != intStrId || typeof(intId) != "number")
    {
        return res.send("please pass proper id");
    }

    //data validation
    if(typeof(empList[intId - 1]) != "object")
    {
        return res.send("No data is available for requested id");
    }

    return res.send(empList[intId - 1]); 



});

//-----------------------------------------Listen-----------------------------------------
app.listen(3444,()=>{

    console.log("Active................");

});