let numPyr = "";
let gate = true;

for(let i = 1;i<=7;i++)
{
    for(let j = 1;j<=i;j++)
    {
        if(j%2 == 0)
        {
            numPyr = numPyr + "#";
            if(gate == true)
            {
                i++;
                gate = false;
            }
        }
        else
        {
            numPyr = numPyr + j;
        }
    }
    numPyr = numPyr + "\n";
    gate = true;
}
console.log(numPyr);