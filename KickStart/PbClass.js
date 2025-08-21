class Car{
    color = "White";
    #tire = 4;
    engine = 1200;

    getTire()
    {
        return this.#tire;
    }
    update(t)
    {
        this.#tire = t;
    }
}

let ertica = new Car();
ertica.color = "Red";
ertica.tire = 5;
console.log(ertica);
console.log(ertica.getTire());
// console.log(Car.#tire);
ertica.update(12);
console.log(ertica.getTire());
