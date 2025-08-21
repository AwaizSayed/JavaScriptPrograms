let express = require("express");
let app = express();

app.get("/user/:id",(req,res)=>{

    let ed = req.params.id;
    return res.send(ed);

});

app.listen(3034,()=>{
    console.log("Active.......");
});