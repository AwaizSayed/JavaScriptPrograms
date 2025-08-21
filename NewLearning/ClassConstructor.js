class User
{
    constructor(name,email,password)
    {
        this.name = name;
        this.email = email;
        this.password = password;
    }

    valuePrint()
    {
        console.log(`${this.name} and ${this.email} and ${this.password}`);
    }
}

let objUser = new User();
objUser.valuePrint();

let objUser1 = new User('Awaiz','a@g.c','aaa');
objUser1.valuePrint();

