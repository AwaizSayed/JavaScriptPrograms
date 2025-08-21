function mirror(arr)
{
    if(!Array.isArray(arr))
    {
        return("please pass an Array.");
    }
    if(arguments[1])
    {
        return("Please pass a single Argument.");
    }
    let marr = []
    for(let i in arr)
    {
        if(typeof(arr[i]) != "number")
        {
            return("please provide an Integer Array");
        }
        marr[i] = arr[i];
    }
    marr.reverse()
    marr.shift();
    carr = arr.concat(marr);
    return(carr);
    
}
console.log(mirror([1,2,3,4,0]));
console.log(mirror([2,3,6,7,8]));