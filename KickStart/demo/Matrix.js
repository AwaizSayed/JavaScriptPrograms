let matrixI = [[1,2,3],[4,5,6],[7,8,9]];
let matrixJ = [[1,2,3],[4,5,6],[7,8,9]];

//-----------------ROW Reversing---------------
let a = 0;
for(let i = 0; i <= 2; i++)
{
    matrixI[i].reverse();
}
// console.log(matrixI);

matrixI.reverse();
// console.log(matrixI);

let c = [];
let d = [];
for(let i = 0; i <= 2;i++)
{
    for(let j = 0; j <= 2;j++)    
    {
        d[j] = matrixI[i][j] + matrixJ[i][j];
    }
    c.push(d);
    d = []
}

console.log(c);