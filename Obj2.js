//obj creation
let student = [

    {id:1, Name:"Awaiz", age:18, batch:"Node 3"},
    {id:2, Name:"Ayan", age:19, batch:"Node 3"},
    {id:3, Name:"Riyaz", age:20, batch:"Node 3"}

];

//Obj Read
console.log(student[0]["Name"]);
console.log(student[1]["batch"]);

//Obj Update
console.log(student[2]["age"]);
student[2]["age"] = 21;
console.log(student[2]["age"]);

//Obj Key addition in an Array of Object
student[2]["qualification"] = "BSC(IT)";
console.log(student[2]["qualification"]);

//Obj deletion
delete student[2]["qualification"];
console.log(student[2]["qualification"]);
