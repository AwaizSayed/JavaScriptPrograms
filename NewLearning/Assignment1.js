let students = [
    {id:1,name:"Awaiz",age:19},
    {id:2,name:"Albaz",age:23},
    {id:3,name:"Amaan",age:21},
    {id:4,name:"Yahya",age:19},
    {id:5,name:"Riaz",age:21}
];
// console.log(typeof(students[1]["id"]));
function removeStudents(id)
{

    //-------------------------------------id Validation-------------------------------------
    if(typeof(id) != "number")
    {
        return(console.log("Please enter proper input!!!"));
    }

    //-------------------------------------Searching result-------------------------------------
    let key;
    for(let i in students)
    {
        if(students[i]["id"] == id)
        {
            key = i;
            console.log("Data found");
            break;
        }
    }
    if(!key)
    {
        return("Data not found!!!");
    }

    //-------------------------------------Deleting Object-------------------------------------
    delete students[key];
    console.log("Data deleted Successfully");
    
}

console.log("Before:- ")
console.log(students);
removeStudents(3);
console.log("After:- ")
console.log(students);