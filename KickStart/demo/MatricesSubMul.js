let matA = [[1,2,3],[4,5,6],[7,8,9]];
let matB = [[9,8,7],[6,5,4],[3,2,1]];

function Sub(a,b)
{
    let c = [[],[],[]];

    for(let i = 0;i <= a.length-1;i++)
    {
        for(let j = 0;j <= b.length-1; j++)
        {
            c[i][j] = a[i][j] - b[i][j];
        }
    }
    return(c);
}

function mul(a,b)
{

    let c = [[],[],[]];

    for(let i = 0;i<=a.length-1;i++)
    {
        for(let j = 0;j<=a.length-1;j++)
        {
            c[i][j] = a[i][j] * b[i][j];
        }
    }
    return(c)

}

console.log(Sub(matA,matB));
console.log(mul(matA,matB));
