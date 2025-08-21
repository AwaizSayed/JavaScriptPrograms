function add(p1,p2,cb)
{
    setTimeout(()=>{
        result = p1+p2;
        cb(result);
    },1000);
}

function multiply(p1,cb)
{
    setTimeout(()=>{
        result = p1 * 2;
        cb(result);
    },1000);
}

function divide(p1,cb)
{
    setTimeout(()=>{
        result = p1/2;
        cb(result);
    },1000);
}

add(10,20,(data)=>{
    multiply(data,(multiplication)=>{
        divide(multiplication,(dividend)=>{
            console.log(dividend);
        });
    });
});