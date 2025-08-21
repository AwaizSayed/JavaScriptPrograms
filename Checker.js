let print ="";
let temp = "";
let gate = true;

for(let i = 1;i<=7;i++)
{
    for(let j = 1;j<=i;j++)
    {
        if(j % 2 != 0)
        {
            print = print + j;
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
    if(temp == "A")
    {
        print = print + "\n";
    }
    gate = true;
    
}
console.log(print); 