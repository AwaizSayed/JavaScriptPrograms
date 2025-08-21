function addAsync(p1,p2)
{
    return new Promise((res,rej)=>{
        let result = p1+p2;
        res(result);
    });
}

function multiplyAsync(p1)
{
    return new Promise((res,rej)=>{
        let result = p1*2;
        res(result);
    }); 
}

function divideAsync(p1)
{
    return new Promise((res,rej)=>{
        let result = p1/2;
        res(result);
    });
}

async function process()
{
    let addition = await addAsync(10,20).catch((err)=>{console.log(err);});
    let multiplication = await multiplyAsync(addition).catch((err)=>{console.log(err);});
    let division = await divideAsync(multiplication).catch((err)=>{console.log(err);});
    console.log(division);
}
process();
console.log("Hello");
console.log("world");