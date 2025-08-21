function add(p1,p2,cb)
{
    if(typeof(p1) != "number")
    {
        cb("PLease pass proper number in parameter 1.");
    }
    if(typeof(p2) != "number")
    {
        cb("Please pass proper number in parameter 2.");
    }
    if(typeof(cb) != "function")
    {
        cb("Pleas pass proper function in parameter 3.");
    }
    cb(null,p1 + p2);

}

function addAsync(p1,p2)
{

    return new Promise((res,rej)=>{

        if(typeof(p1) != "number")
        {
            rej("Please pass proper number in parameter 1.");
        }
        if(typeof(p2) != "number")
        {
            rej("Please pass proper number in parameter 2.");
        }

        add(p1,p2,(err,data)=>{

            if(err)
            {
                rej("Error : ",err);
            }
            res(data);

        });

    });

}

async function execute()
{

    let a = await addAsync(12,38).catch((err)=>{console.log("Error : ",err);});
    if(a)
    {
        console.log(a);
    }

}
execute();