function wait(abc,cb)
{
    setTimeout
    (() =>
        {
           name = abc + " Hello";
          cb(name);
        }
    ,4000)  
}
let a = (nm) =>
{
    console.log(nm);
}
wait("Albaz",a);