function alternate(ab)
{
    if(typeof(ab) != "number")
    {
        return ("Not a Number");
    }
    if(ab > 34)
    {
        return (ab - 23);
    }
    if(ab < 34)
    {
        return("Pass number which is greater than 34");
    }
}
console.log(alternate("90"));