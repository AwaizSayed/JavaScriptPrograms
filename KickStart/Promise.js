function add(p1,p2)
{
    return new Promise((res,rej)=>{
        let result = p1+p2;
        res(result);
    });
}

let data = add(20,30);
data.then((d1)=>{
    console.log(d1);
}).catch((e1)=>{
    console.log(e1);
});
