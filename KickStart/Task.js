let output = "abcdefghijklmnopqrstuvwxyz";
let outputarr = [];
let otp = 1;
let j = 0;
let add = "";

for(let i = 0;i<=output.length;i++)
{

    add = add + output[i];
    if(otp % 2 == 0 )
    {

        outputarr[j] = add; 
        add = "";
        j++;

    }
    otp++;

}
console.log(outputarr);