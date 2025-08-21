function add(p1,p2,cb)
{
    setTimeout(()=>{
        let result = p1 +p2;
        cb(null,result);
    },2000);
}
add(20,30,(err,data)=>{
    console.log(data);
});
console.log("Hello");