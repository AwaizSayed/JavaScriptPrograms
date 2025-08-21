// let myData = ["Awaiz",19,40,100];
// console.log(myData);

let funcArray = [()=>{
    return("Hello World");
},
(a,b)=>{
    return(a+b);
}];

// let func = funcArray[1];
console.log(funcArray[1](4,5));

let arraysObject = [{name:"Awaiz",age:19,salary:2000000000,Role:"Backend Developer"},{name:"Samir",age:22,salary:4500000000,Role:"Frontend Developer"}];
console.log(arraysObject[0].salary);