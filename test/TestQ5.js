function mean(m)
{

    if(!Number.isInteger(m))
    {
        return("please pass Integer number.");
    }
    if(arguments[1])
    {
        return("Please pass only one argument.");
    }
    let con = m.toString();
    let add = 0
    for(let i of con)
    {
        add = add +(i*1);
    }
    return(add/con.length);

}

console.log(mean(24));
console.log(mean(1986));
console.log(mean(46));
console.log(mean(1234567));