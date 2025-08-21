let name = "Awaiz";
let age = 20;
let isMale = true;

console.log(name);
console.log(" Hello "+name);

let familyMembers = ["Mother","Father","Sister"];

console.log(familyMembers[1]);

let i = 0;

while(i<=5)
{
    console.log(i);
    i++;
}

do
{
    console.log(i);
    i--;
}while(i>=0);

for(let i=5;i>=0;i--)
{
    console.log(i);
}
console.log(i);
if(i<=0)
{
    console.log("Hello");
}
else
{
    console.log("Bye");
}

function sayHello()
{
    console.log("Hi");
}

sayHello();

let myName = function(){
    console.log("Awaiz");
}

myName();

let sirName = () =>{console.log("Kashif");};
sirName();

let object1 = {name:"Awaiz",age:20,bloodGroup:"O+"};

console.log(object1);
console.log(object1["age"]);

