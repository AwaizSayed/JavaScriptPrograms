//--------------------------Q5----------------------------

function add(p1,p2)
{
    if(typeof(p1) == "number" && typeof(p2) == "number" )
    {

        return(p1+p2);

    }
    else
    {
        return("Not a number!");
    }
}

console.log(add(12,7));