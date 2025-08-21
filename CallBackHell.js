function add(p1,p2,cb)
{
    setTimeout(()=>{cb(p1+p2);},1000);
}
function multiply(p1,cb)
{
    setTimeout(()=>{cb(p1*2);},2000);
}
function divide(p1,cb)
{
    setTimeout(()=>{cb(p1/2);},1000);
}
function process()
{
    add(10,20,(addition)=>{
        multiply(addition,(multiplication)=>
        {multiplication = multiplication *2;
             divide(multiplication,(division)=>{
                console.log(division)})})})
}
process();