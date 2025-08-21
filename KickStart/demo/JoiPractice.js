//-----------------------------------------IMPORT-----------------------------------------
let express = require("express");       //importing express library
let joi = require("joi");               //importing joi library

//-----------------------------------------INITIALIZE-----------------------------------------
let app = express();                    //executing express() method to get all the elements in return

//-----------------------------------------MIDDLEWARE-----------------------------------------
app.use(express.json());                //putting middleware to get data in json format

//-----------------------------------------JOI LIBRARY USE-----------------------------------------
async function validate(data)
{

    let schema = joi.object({

        name : joi.string().min(1).max(9).required(),
        gender : joi.string().min(4).max(6).required(),
        age: joi.number().required(),
        salary : joi.number().required(),
        role: joi.string().required()

    });
    
    let valid = await schema.validateAsync(data).catch((err)=>{ //{name:"Awaiz",gender:"male",age:19,salary:200000,role:"Backend Engineer"}

        return({error:err});

    });

    if(!valid || (valid && valid.error))
    {
        let msg = [];
        for(let i of valid.error.details)
        {
            msg.push(i.message);
        }
        return({error:msg});
    }
    return({data:valid,data1:valid});

}

//-----------------------------------------ROUTING-----------------------------------------
app.post("/user/joi",async (req,res)=>{

    // return res.send("Data recieved successfully");
    let check = await validate(req.body).catch((err)=>{console.log(err);});
    return res.send(check);

});

//-----------------------------------------SERVER-----------------------------------------
app.listen(3046,()=>{

    console.log("Active....");

});
