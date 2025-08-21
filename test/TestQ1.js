//-----------Mohsin bro's Test---------------------------
// let array=[3,5,2,1,4];
// let newarr = [];
// newarr = array.sort();
// console.log(newarr);

//function for adding parameters
function add(p1,p2)
{

    //Argument validation
    if(arguments[2])
    {
        return("please pass 2 numbers for addition.");
    }

    //Parameter1 and Parameter2 Validation
    if(typeof(p1) != "number" || typeof(p2) != "number")
    {
        return("Please pass number");
    }

    //Adding and returning parameter1 and parameter2
    return(p1 + p2);
}

//displaying data
console.log(add(8,6));
console.log(add(-1,-4));


