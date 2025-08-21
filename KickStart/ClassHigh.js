// class
// func = hihest,lowest,TransformStreamDefaultController
// pass data through cons
// data cannot be changed

class Salary
{
    #sal;
    
    highSalary()
    {
        var f = this.#sal[0];
        for(let i of this.#sal)
        {
            if(i > f)
            {
                f = i;
            }
        }
        return(f);
    }

    lowSalary()
    {
        var low = this.#sal[0];
        for(let i of this.#sal)
        {
            // console.log("Hi")
            if(i < low)
            {
                low = i;
            }
        }
        return(low);
    }

    total()
    {
        var tot = 0;
        for(let i of this.#sal)
        {
            tot = tot + i;
        }
        return(tot);
    }

    constructor(salaries)
    {
        this.#sal = salaries;
    }
}
let abc = new Salary([1000,2000,5000,2500,100,3000,500]);
console.log("Highest Salary : " + abc.highSalary());
console.log("Lowest Salary : " + abc.lowSalary());
console.log("Total Salary : " + abc.total());
