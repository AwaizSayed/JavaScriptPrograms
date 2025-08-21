function reverse(arrarg)
{

    //Array and String Validation
    if(typeof(arrarg) == "string" || Array.isArray(arrarg))
    {
        
        let data = [];

       for(let i = arrarg.length-1; i>=0; i--){

        data[data.length]=arrarg[i]
        
       }

        // console.log(typeof(data))
        if(typeof(arrarg) == "string")
        {
            data = data.join("");
        }
        // console.log(typeof(data))

        return(data);
    }
    else
    {
        return("The data cannot be reversed");
    }
    
}

//Displaying Data
console.log(reverse([1,2,3,4,5]));
console.log(reverse("hello"));
console.log(reverse(456));