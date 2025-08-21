let numPyr = "";

for(let i = 1;i<=5;i++)
{
    for(let j = 1;j<=i;j++)
    {
        numPyr = numPyr + j;
    }
    numPyr = numPyr + "\n";
}
console.log(numPyr);