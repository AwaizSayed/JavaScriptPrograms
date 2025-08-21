//Steps:-
// userdata validation
//check if id exists, fetch data
//update user data
//update list
// return user data

let students = [
    {id:1,name:'Abc',email:'abc@g.c'},
    {id:2,name:'Awaiz',email:'awaiz@g.c'},
    {id:3,name:'Mizan',email:'mizan@g.c'},
    {id:4,name:'Zahir',email:'zahir@g.c'},
    {id:5,name:'Albaz',email:'albaz@g.c'}
];//data

function updateDetail(id,detail)//Update function
{
    if(typeof(id) != 'number')//id validation
    {
        return 'please provide proper id number';
    }
    if(typeof(detail) != 'object')//detail validation
    {
        return 'please provide proper data to update';
    }

    let index,userData;
    for(let i in students)//fetching data
    {
        if(students[i].id == id)//matching id and i(index)
        {
            index=i;
            userData = students[i];
            break;
        }
    }

    if(!userData)//checking for data we got from loop
    {
        return 'id does\'nt exist'
    }

    if(typeof(detail.name) == 'string')//updating name
    {
        userData.name = detail.name;
    }
    if(typeof(detail.email) == 'string')//updating email
    {
        userData.email = detail.email;
    }

    students[index] = userData;//updating data

    return userData;//returning updated data

}

console.log(students,'\n\n');

console.log(updateDetail(1,{}));
console.log(updateDetail(0,{name:'Samiullah',email:'Samiullah@g.c'}));
console.log(updateDetail(1,{name:'Sauban'}));
// console.log(updateData());
console.log(updateDetail(3,{name:'Mohsin',email:'mohsin@g.c'}));
console.log(updateDetail(5,{email:'a@g.c'}),'\n\n');

console.log(students);