let num = 2;
let temp=0;

for(let i = 2;i<num;i++)
{

    // console.log(i);
    // console.log(num);
    // console.log(num % i);
    if(num % i == 0)
    {

        temp++;
        break;

    }

}

if(temp == 1)
{

    console.log("It is a prime number")

}
else
{

    console.log("It is not a prime number");

}