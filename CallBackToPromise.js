function add(p1,p2,cb)
{
    setTimeOut(()=>{
        let result = p1+p2;
        cb(result);

    },1000);
}

function multiply(p1,cb)
{
    setTimeout(()=>{
        if(!p1)
        {
            cb("error");
        }
        let result = p1*2;
        cb(null,result);
    },1000);
}

function multiplyAsync(num)
{
    return new Promise((res,rej)=>{
        multiply(num,(err,result)=>{
            if(err)
            {
                rej(err);
            }
            res(result);
        });
    });
}

async function process()
{
    let multiplication = await multiplyAsync(10).catch((err)=>{console.log(err);});
    console.log("addition of no.",multiplication);
}
process();