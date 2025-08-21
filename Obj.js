//Object creation
let studentDetail = {
    id : 2,
    name : "awaiz",
    age : 18,
    batch : "Node 3"
}

//Object Read
console.log(studentDetail["name"]);

//Object Update
studentDetail["name"] = "Awaiz";
console.log(studentDetail["name"]);

//Object Deletion
console.log(studentDetail["batch"]);
delete studentDetail["batch"];
console.log(studentDetail["batch"]);