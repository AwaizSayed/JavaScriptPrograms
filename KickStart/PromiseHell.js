//--------------------------LINE----------------------------
function line(data)
{
    console.log(`-----------------------------${data}---------------------------`);
}

//------------------------ADDITION--------------------------
function add(p1,p2)
{
    return new Promise((res,rej)=>{
        res(p1 + p2);
    });
}

//-----------------------SUBTRACTION-------------------------
function sub(p1)
{
    return new Promise((res,rej)=>{
        res(p1 - 2);
    });
}

//-----------------------MULTIPLICATION-----------------------
function mul(p1)
{
    return new Promise((res,rej)=>{
        res(p1 * 2);
    });
}

//----------------------CALLING ADDITION-----------------------
let addData = add(12,34);
addData.then((ad1)=>{
    line("ADDITION");
    console.log(ad1);

    //-------------------------CALLING SUBTRACTION------------------------
    let subData = sub(ad1);
    subData.then((sd1)=>{
        line("SUBTRACTION");
        console.log(sd1);

        //----------------------------CALLING MULTIPLICATION------------------------
        let mulData = mul(sd1)
        mulData.then((md1)=>{
            line("MULTIPLICATION");
            console.log(md1);
        }).catch((me1)=>{
            line("MULTIPLICATION");
            console.log(me1);
        });
        //---------------------------------------------------------------------------

    }).catch((se1)=>{
        line("SUBTRACTION");
        console.log(se1);
    });
    //-------------------------------------------------------------------------------

}).catch((ae1)=>{
    line("ADDITION");
    console.log(ae1);
});
//-----------------------------------------------------------------------------------
