//Calculating Highest Salary using parametarized function by passing an array
function high(p1)
{
    if(Array.isArray(p1))
    {
        
        if(typeof(p1[0]) == "number")
        {

            ele1 = p1[0];
            for(let i in p1)
            {

                if(typeof(p1[i]) == "number")
                {

                    if(p1[i]>ele1)
                    {
                        ele1 = p1[i];
                    }

                }
                else
                {
                    return("Element at " + i +" pos is not a number.");
                }

            }

            return("Highest Salary is "+ ele1);


        }
        else
        {

            return("Element at 0 pos is not a number.");

        }

    }
    else
    {
        return("Please pass an array of elements type number.");
    }
} 

//Calculating Lowest Salary using parametarized function by passing an array
function low(p1)
{
    if(Array.isArray(p1))
    {
        
        if(typeof(p1[0]) == "number")
        {

            ele1 = p1[0];
            for(let i in p1)
            {

                if(typeof(p1[i]) == "number")
                {

                    if(p1[i]<ele1)
                    {
                        ele1 = p1[i];
                    }

                }
                else
                {
                    return("Element at " + i +" pos is not a number.");
                }

            }

            return("Lowest Salary is "+ ele1);


        }
        else
        {

            return("Element at 0 pos is not a number.");

        }

    }
    else
    {
        return("Please pass an array of elements type number.");
    }
}

//Calculating Total Salary using parametarized function by passing an array
function tota(p1)
{
    if(Array.isArray(p1))
    {
        
        if(typeof(p1[0]) == "number")
        {

            tot = 0;
            for(let i in p1)
            {

                if(typeof(p1[i]) == "number")
                {

                    tot = tot + p1[i]

                }
                else
                {
                    return("Element at " + i +" pos is not a number.");
                }

            }

            return("Total Salary is "+ tot);


        }
        else
        {

            return("Element at 0 pos is not a number.");

        }

    }
    else
    {
        return("Please pass an array of elements type number.");
    }
}



total = [1000,2000,5000,500,3000];
console.log(high(total));
console.log(low(total));
console.log(tota(total));