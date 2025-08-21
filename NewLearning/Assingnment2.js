let data = [
    {id:1,email:'1@g.c',password:'111'},
    {id:2,email:'2@g.c',password:'222'},
    {id:3,email:'3@g.c',password:'333'},
    {id:4,email:'4@g.c',password:'444'},
    {id:5,email:'5@g.c',password:'555'}
];  //Data

function login(email, password)
{
    if(typeof(email) != 'string' && typeof(password) != 'string')//validation
    {
        return 'Please enter proper input';
    }

    let key;
    for(let i in data)//searching
    {
        if(data[i]['email'] == email && data[i]['password'] == password)
        {
            key = true;
            break;
        }
    }

    if(!key)    //Returning success/failure
    {
        return 'Data does\'nt exist'; 
    }
    else
    {
        return 'data found Successfully';
    }

}

console.log(data);
let msg = login('1@g.c','111');
console.log(msg);