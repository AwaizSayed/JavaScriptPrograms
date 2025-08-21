let age = 19;
if(typeof(age) == "number")
{
    console.log(age,"\n");
}
else
{
    console.log("Age should be in Number","\n");
}

//Number
console.log(typeof(123),"\n");

//String
console.log(typeof("Awaiz"),"\n");

//Undefined
let unde;
console.log(typeof(unde),"\n");

//Boolean
let bool = true;
console.log(typeof(bool),"\n");

//Null
let nul = null;
console.log(typeof(nul ),"\n"); 

//Array
let arr = ["Awaiz",18,"20203C0040","CO5|C"];
console.log(typeof(arr));
console.log(typeof(arr[0]));
console.log(typeof(arr[1]),"\n")

//Object
let obj = {name : "Awaiz", age : 18,rollNo : "20203C0040", div : "c"  } ;
console.log(typeof(obj));
//console.log(obj["name"]);
console.log(typeof(obj["name"]));
console.log(typeof(obj["age"]),"\n");

