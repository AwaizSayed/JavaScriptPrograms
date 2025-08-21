//add function
function add(p1,p2)
{
    return new Promise((res,rej)=>{

        if(typeof(p1) != "number" || typeof(p2) != "number")
        {
            rej("Please pass number parameters");
        }
        res(p1+p2);

    });
}

//multiply function
function multiply(p1)
{
    
    return new Promise((res,rej)=>{

        //p1 number validation
        if(typeof(p1) != "number")
        {
            rej("Please pass a number parameter");
        }

        //passing multiplyed value
        // console.log(typeof(p1));
        res(p1 * 2);

    });

}

//divide function
function divide(p1)
{

    return new Promise((res,rej)=>{

        //---------p1 number validation---------
        if(typeof(p1) != "number")
        {

            rej("Please pass a number parameter");

        }

        //-----------passing divided value----------
        res(p1 / 2);

    });

}

//-----------------async function------------------
async function process()
{

    let ad = await add(10,20).catch((error)=>{console.log(error);});
    let mu = await multiply(ad).catch((error)=>{console.log(error);});
    let di = await divide(mu).catch((error)=>{console.log(error);});
    console.log(di);

}

//-----------------calling process function--------------
process();

//Async can be used only in func.
//await cant be written outside of func.
//await will wait for the promise to complete.
//the thing which is resolved will come in variable because of await(no need to write then).
//writing catch in mandatory.
//await can be used only in async function.