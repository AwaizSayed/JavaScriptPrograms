function mul(p1,p2,cb)
{
    setTimeout(()=>{
        let mul = p1 * p2;
        cb(null,mul);
    },3000);

}
mul(2,3,(err,data)=>{

    console.log(data);

});

function total(arrarg,cb)
{

    setTimeout(()=>{
        tot = 0;

        for(let i of arrarg)
        {
            tot = tot + i;
        }
        cb(null,tot);

    },6000);

}
total([1000,2000,4000,1000,2000],(err,data)=>{
    console.log(data);
});

