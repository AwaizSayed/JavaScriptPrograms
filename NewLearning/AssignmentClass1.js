class Car
{
    constructor(name,company,engin,color,topSpeed)
    {
        this.name = name;
        this.company = company;
        this.engin = engin;
        this.color = color;
        this.topSpeed = topSpeed;
    }

    carDetails()
    {
        return `${this.name}\ncompany: ${this.company}\nengin: ${this.engin}\ncolor: ${this.color}\nTop Speed: ${this.topSpeed}\n`;
    }
}

let objCar = new Car('Bulero','Tata Motors','V8','White','180 km/h');
let objCarDetail = objCar.carDetails();
console.log(objCarDetail);

let objCar1 = new Car('Thar','Tata Motors','V9','Black','160 km/h');
let objCarDetail1 = objCar1.carDetails();
console.log(objCarDetail1);

let objCar2 = new Car('F1','Jaguar','V12','Red','450 km/h');
let objCarDetail2 = objCar2.carDetails();
console.log(objCarDetail2);