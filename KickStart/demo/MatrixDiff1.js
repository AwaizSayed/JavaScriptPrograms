let a = [[3,5,7],[8,2,6],[1,4,9]];
let b = [[5,2,9],[3,1,7],[4,6,8]];
let c = [[],[],[]];
let la = 0,lb=2;

for(let i = 0;i <= 2;i++)
{
    for(let j = 2;j >= 0;j--)
    {

        c[i][la] =  a[i][la] + b[lb][j];
        // console.log(a[i][la] + " " + b[lb][j]);
        la++;

    }
    la = 0;
    lb--;
    
}

console.log(c);