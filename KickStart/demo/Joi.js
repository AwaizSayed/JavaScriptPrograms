let express = require("express");
let app = express();

let joi = require("joi");
app.use(express.json());

async function validate(data){
    let schema = joi.object({

        name : joi.string().min(2).max(15).required(),
        salary : joi.number().required(),
        contact : joi.number().required(),
        role : joi.string().min(2).max(20).required()

    });

    let valid = await schema.validateAsync(data).catch((err)=>{
        return {error:err};                                         //valid -> error -> details
    });

    if(!valid || (valid && valid.error))
    {
        let msg = [];

        for(let i of valid.error.details)
        {
            msg.push(i.message);
        }
        return{error:msg};
    }
    return{data:valid};
}

app.post("/user",async (req,res)=>{

    let check = await validate(req.body).catch((err) =>{
        return {error:err};
    });

    if(!check || (check && check.error))
    {
       return res.status(400).send({error:check.error});
    }

    return res.send("added");

});

app.listen(3057,()=>{console.log("Active.......");});