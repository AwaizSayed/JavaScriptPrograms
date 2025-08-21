function albaz(p1,p2) 
{
    p1();
    p2();
}
let a = () =>
{
    console.log("Albaz");
}

let b = () =>
{
    console.log("Khan");
}

albaz(a,b);