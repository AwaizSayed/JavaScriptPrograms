class User{
    name="Shah";
    age=20;
    // User = 12;
    getName(){
        return this.name
    }
}
let a= new User()
a.name = "dude"
a.age=32
console.log(a.getName())
console.log(a.age +" "+a.name)
console.log(a)
let b = a;
console.log(b);
b.age = 12;
console.log(b)
console.log(a)