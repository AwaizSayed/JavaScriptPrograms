//Variable Checking
/*Variable Should not be of these values - null,undefined,0,false*/


//Positive First Approach
let count = 23;

if(count)                           //if variable will be of Above mentioned types it will go to else block as it is Positive Approach
{
    console.log("Count");
}
else
{
    console.log("Provide Count");
}

//Negative First Approach

if(!count)                          //if variable will be of Above mentioned types it will go to if block as it is Negative Approach
{
    console.log("Provide Count");
}
else
{
    console.log("Count");
}