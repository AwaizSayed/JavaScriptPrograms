let express = require("express");

let app = express();

app.get("/user/testparams/:id",(req,res)=>{

    req.params.id = 123;
    return res.send(req.params.id);

});

app.listen(3045,()=>{console.log("Active......");});

//Testing result:parameter of params can not be changed.