function Total(arr)
{

    return new Promise((res,rej)=>{

        //Argument Validation
        if(arguments[1])
        {
            rej("Please pass a Single Argument.");
        }

        //Array Validation
        if(!Array.isArray(arr))
        {
            rej("Please pass an Array with Employees Salary.");
        }

        //Empty Array Validation
        if(!arr[0])
        {
            rej("Please pass Elements in an Array(Salaries Should be in Number).");
        }

        //Total Salary
        let tot = 0;
        for(let i of arr)
        {
            if(typeof(i) != "number")
            {
                rej("Please pass Salaries in Number.");
            }
            tot = tot + i;
        }
        res(tot);

    });

}

function High(arr)
{

    return new Promise((res,rej)=>{

        //Argument Validation
        if(arguments[1])
        {
            rej("Please pass Only one argument which will be Array.");
        }

        //Array elements Validation
        if(!arr[0] || typeof(arr[0]) != "number")
        {
            rej("Please pass Salaries in an Array(Salaries Should be in Number).");
        }

        //Array Validation
        if(!Array.isArray(arr))
        {
            rej("PLease pass an Array of Salary.");
        }

        //Highest salary
        let  high = arr[0];
        for(let i of arr)
        {
            if(typeof(i) != "number")
            {
                rej("Please pass salaries in number.")
            }

            if(high < i)
            {
                high = i;
            }
        }
        res(high);

    });

}

//----------------------------------LOWEST SALARY----------------------------------------
function Low(arr)
{

    return new Promise((res,rej)=>{

        //arguments validation
        if(arguments[1])
        {
            rej("Please pass Single Argument as an Array.");
        }

        //Array validation
        if(!Array.isArray(arr))
        {
            rej("Please pass Array as an Argument.");
        }

        //Array elements validation
        if(!arr[0])
        {
            rej("Please pass Array elements.");
        }

        //array 0th index value Validation
        if(typeof(arr[0]) != "number")
        {
            rej("Please pass salaries in Number.");
        }

        //Lowest Salary
        let low = arr[0];
        for(let i of arr)
        {

            if(typeof(i) != "number")
            {
                rej("Please pass salaries in Number.");
            }

            if(low > i)
            {
                low = i;
            }

        }
        res(low);


    });

}

module.exports = {

    total : Total,
    high : High,
    low : Low

};
