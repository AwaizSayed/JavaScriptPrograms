function add(p1,p2)
{
    return new Promise((res,rej)=>{
        let result = p1+p2;
        res(result);
    });
}
let calculation = add(66,32);
calculation.then((abc)=>{
    console.log(abc);
});
calculation.catch((err)=>{
    console.log("Error",err);
});