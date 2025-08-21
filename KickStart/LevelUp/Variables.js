//-----------------------------------------NUMBER-----------------------------------------
//hoisted means variable or any other token is declared before program is executed.
// console.log(c);
var a = 3.1, b = 12;
{
console.log(a+b);
}

//-----------------------------------------String-----------------------------------------
let str = "Awaiz";
let arr = [];
let ss = 0
for(let i in str)
{

    arr[ss] = str[i];
    ss++;

}

console.log(arr);

let str1 = "";
ss = 0;
for(let i in arr)
{
    str1 = str1 + arr[i];
    // console.log(str1);
}

console.log(str1);

let str2 = "!@#$%^&*()_+=-{}|\\][:'<>?/.,";
console.log(str2);