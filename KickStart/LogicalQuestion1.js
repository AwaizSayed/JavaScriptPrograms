//Convert Minutes into seconds
function convert(minute)
{
    if(Number.isInteger(minute))
    {
        return(minute * 60);
    }
    else
    {
        return("Please pass an Integer Number");
    }
}
console.log(convert(5));
console.log(convert(3));
console.log(convert(2));
console.log(convert("Hello"));
console.log(convert(12.33));