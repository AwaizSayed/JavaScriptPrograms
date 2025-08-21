//---------------------------------------------Data-------------------------------------------
let students = [
    {id:1,name:'Awaiz',age:19},
    {id:2,name:'Riaz',age:21},
    {id:3,name:'Amaan',age:21},
    {id:4,name:'Albaz',age:23},
    {id:5,name:'Yahya',age:19}
];

//-------------------------------------------Data deleting function-------------------------------------------
function removestudents(id)
{
    //----------------------------------Validation----------------------------------
    if(typeof(id) != 'number')
    {
        return("Please enter proper input");
    }
    //----------------------------------Searching Data----------------------------------
    let index;
    for(let i in students)
    {
        if(students[i]["id"] == id)
        {
            index = i;
            break;
        }
    }

    if(!index)
    {
        return("Data not found!!!");
    }

    //----------------------------------Deleting Data----------------------------------
    delete students[index];

    //----------------------------------Output----------------------------------
    return("Data deleted Successfully");
}

console.log("Before:-\n",students);         //Result before
let msg = removestudents(2);                //Data calling
console.log(msg+"\nAfter:-\n",students);    //Result after