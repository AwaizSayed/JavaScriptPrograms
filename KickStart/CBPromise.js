
function add(p1,p2,cb)
{
    cb(p1+p2);
}

function addAsync(p1,p2)
{

    return new Promise((res,rej)=>{

        add(p1,p2,(data)=>{
            res(data);
        })

    });

}

async function execute()
{
    let a = await addAsync(12,28).catch((err) => {console.log("Error : ",err);});
    console.log(a);
}

execute();