let input1 = 5;
let ans = 0;
let val1 = 0;
let val2 = 1;
for(let i = 1;i <= input1;i++)
{
    ans = val1 + val2;
    val1 = val2;
    val2 = ans;
    console.log(ans);
} 