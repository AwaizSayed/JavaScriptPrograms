function mul(p1,p2,cb)
{
    cb(p1*p2);
}

let multiply = (sum) => {
    console.log(sum);
};

mul(2,3,multiply);