//-----------------------------------------IMPORT-----------------------------------------
let express = require("express");

//-----------------------------------------INTIALIZE-----------------------------------------
let app = express();

//-----------------------------------------MIDDLEWARE-----------------------------------------
app.use(express.json());

//-----------------------------------------ROUTING-----------------------------------------
app.post("/user/:name/:age/:salary/:role",(req,res)=>{

    let a = 1,b = 2,c = 0;
    c = a + b;
    str = c.toString();
    console.log(str);
    return res.send(str);

});

//-----------------------------------------SERVER-----------------------------------------
app.listen(3056,()=>{
    console.log("Server is activated successfully......");
});

