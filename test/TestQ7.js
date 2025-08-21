function repeatString(txt, n) 
{

    //Argument Validation
    if (arguments[2]) 
    {
        return("please pass only 2 arguments first is String Second is number(how much time you have to repeat).");
    }

    //String Validation
    if (typeof (txt) != "string") 
    {
        return("Not A String");
    }

    //Number Validation
    if (typeof (n) != "number") 
    {
        return("Please pass Second parameter as Integer number.");
    }

    //String Concatenation
    let txt1 = ""
    for(let i = 1;i <= n;i++)
    {
        txt1 = txt1+txt;
    }
    return(txt1);

}

//Display data
console.log(repeatString("Mubashir",2));
console.log(repeatString("Matt",3));
console.log(repeatString(1990,7));
