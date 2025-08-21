class Car
{
    tire = 4;
    seat = 4;
    mirror = 3;
}

class Lamborghini extends Car
{
    name = 'k19';
    engin = 'V9'  ;
    color = 'Neon Green';
    topSpeed = '300 km/h';
}

class TataMotors extends Car
{
    name = 'Thar';
    engin = 'V7';
    color = 'Black';
    topSpeed = '160 km/h';
}

let objLamborghini = new Lamborghini();
console.log(objLamborghini);

let objTataMotors = new TataMotors();
console.log(objTataMotors);


class Animals
{
    legs = 4;
    eyes = 2;
    tail = 1;
}

class Cat extends Animals
{
    createsSound = 'meow';
}

class Dog extends Animals
{
    createsSound = 'Bark';
}

class Cat1 extends Cat
{
    color = 'Brown';
}

class Cat2 extends Cat
{
    color = 'White';
}

class Dog1 extends Dog
{
    color = 'Black';
}

class Dog2 extends Dog
{
    color = 'Grey';
}

let objAnimals = new Animals();
console.log(objAnimals);

let objCat = new Cat();
console.log(objCat);

let objCat1 = new Cat1();
console.log(objCat1);

let objCat2 = new Cat2();
console.log(objCat2);

let objDog = new Dog();
console.log(objDog);

let objDog1 = new Dog1();
console.log(objDog1);

let objDog2 = new Dog2();
console.log(objDog2);