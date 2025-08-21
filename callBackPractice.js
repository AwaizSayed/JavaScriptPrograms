function add(a,b,cb)
{
    cb(a+b);
}

let add1 = (sum) =>
{
    console.log("Addition is " + sum);
}

add(12,23,add1);