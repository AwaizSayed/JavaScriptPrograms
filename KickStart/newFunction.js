function add()
{
    let total = 0;
    for(let i in arguments)
    {
        total = arguments[i] + total;
    }

    return total;
}
console.log(add(10,20));
console.log(add(10,20,30,600));