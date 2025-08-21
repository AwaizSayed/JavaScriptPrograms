class Employee
{
    name = 'Saubhan';
    age = 19;
    salary = 10000000;
}

class Teacher
{
    name = 'Mizan';
    age = 20;
    salary = 120000000;
}

class Friend
{
    name1 = 'Mizan';
    name2 = 'Zahir';
    name3 = 'Albaz';
}

class Hospital
{
    name = 'Hi tech';
    location = 'Chembur';
    contact_no = 9878653428;
}

let objHospital = new Hospital();
console.log(objHospital.name);
console.log(objHospital.location);
console.log(objHospital.contact_no);

let objEmployee = new Employee();
console.log(objEmployee.name);
console.log(objEmployee.age);
console.log(objEmployee.salary);

let objTeacher = new Teacher();
console.log(objTeacher.age);
console.log(objTeacher.name);
console.log(objTeacher.salary);

let objFriend = new Friend();
console.log(objFriend.name1);
console.log(objFriend.name2);
console.log(objFriend.name3);