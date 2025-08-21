let data = [
    {id:1,email:'1@g.c',password:'111'},
    {id:2,email:'2@g.c',password:'222'},
    {id:3,email:'3@g.c',password:'333'},
    {id:4,email:'4@g.c',password:'444'},
    {id:5,email:'5@g.c',password:'555'}
];

function login(email, password)
{
    if(typeof(email) != 'string')//validation email
    {
        return 'Please enter proper email id';
    }
    if(typeof(password) != 'string')//validation password
    {
        return 'Please enter proper password';
    }

    let key;
    for(let i in data)//searching
    {
        if(data[i]['email'] == email && data[i]['password'])
        {
            key = true;
            break;
        }
    }

    if(!key)//returning success/failure
    {
        return 'Data not found';
    }
    return 'Data found';
}

console.log(data);
let msg = login('1@g.c','111');
console.log(msg);