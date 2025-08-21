numPyr = "";
for(let i = 1;i<=6;i++)
{
    for(let j = 1;j<=i;j++)
    {
        if(j%2 != 0)
        {
            numPyr = numPyr + j;
        }
        else
        {
            numPyr = numPyr + "#";
        }
    }
    numPyr = numPyr + "\n";
}
console.log(numPyr);