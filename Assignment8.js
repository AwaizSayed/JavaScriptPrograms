let print ="";

for(let i = 1;i<=6;i++)
{
    for(let j = 1;j<=i;j++)
    {
        if(j % 2 != 0)
        {
            print = print + j;//console.log(j)
        }
        else
        {
            print = print + "#";
        }
    }
    print = print + "\n";
}
console.log(print); 