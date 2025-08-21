let a = [[1,2,3],[4,5,6],[7,8,9]];
let b = [[],[],[]];
let la = 0,lb = 0;

for(let i = 2;i >= 0;i--)
{
    for(let j = 2; j >= 0;j--)
    {
        console.log(j);
        b[la][lb] = a[j][i];
        lb++;
    }
    la++;
    lb = 0;
}
console.log(b);