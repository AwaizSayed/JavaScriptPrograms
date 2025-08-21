function wait(cb)
{
    setTimeout(()=>{cb("hello")},1000); 
}
wait((data)=>{console.log(data);});
console.log("after");