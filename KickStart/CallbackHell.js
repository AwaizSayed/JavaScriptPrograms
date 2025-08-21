function add(p1,p2,CB)
{
    setTimeout(()=>{

        let result = p1+p2;
        return(CB(null,result));

    },2000);
}

function multiply(p1,CB)
{
    setTimeout(()=>{

        let result = p1*2;
        return(CB(null,result));

    },3000);
}

function divide(p1,CB)
{

    setTimeout(()=>{

        result = p1/2;
        return(CB(null,result));

    },4000);

}

function line(a){
    console.log(`--------------------${a}----------------------`);
}

add(12,23,(err,data)=>{
    if(err)
    {
        return console.log("Add error : ",err);
    }
    line("ADDITION");
    console.log(data);
    multiply(data,(mulErr,mulData)=>{

        if(mulErr)
        {
            return console.log("MUl Error : ",mulErr);
        }
        line("MULTIPLICATION");
        console.log(mulData);

        divide(mulData,(divError,divData)=>{

            if(divError)
            {
                return(console.log("Div Error : ",divError));
            }
            line("DIVISION");
            console.log(divData);

        });

    });

});

