let print ="";
let temp = "";
let gate = true;

for(let i = 1;i<=7;i++)
{
    for(let j = 1;j<=i;j++)
    {
        //console.log("enter : "+i)
        if(j % 2 != 0)
        {
            print = print + j; //console.log(j)
            temp = "A";
        }
        else
        {
            print = print + "#";
            temp = "B";
            if(gate == true)
            {
                i++;
                gate = false;
            }
        }
        
    }
    //console.log("exit : "+i)
    // print = print + "\n";   
    if(temp == "A")
    {
        print = print + "\n";
        //console.log(i)
    }
    gate = true;
    
}
console.log(print); 