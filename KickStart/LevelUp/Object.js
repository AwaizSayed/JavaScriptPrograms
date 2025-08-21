let obj = {

    hello : function()
    {
        return("Hello world");
    }

};
// console.log(hi);
console.log(obj["hello"]());

let objArray = {emp1:["Awaiz",19,"Backend Developer",2000000000],emp2:["Samir",22,"Frontend Developer",5600000000]};
console.log(objArray.emp1[0]);

let objectsObject = {emp1:{name:"Awaiz",age:19,salary:200000000,role:"Backend Developer"},emp2:{name:"Samir",age:21,salary:450000000,role:"Frontend Developer"}};
console.log(objectsObject.emp2.salary);