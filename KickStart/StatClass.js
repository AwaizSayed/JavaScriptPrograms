class Car
{
    color = "White";
    static #tire = 4;
    engine = 1200;

    static abc()
    {
        return this.#tire;
    }
    static updt(t)
    {
        this.#tire = t;
    }

}
console.log(Car)
let ertica = new Car();
console.log(ertica);
// ertica.abc();
console.log(Car.abc());

Car.updt(13);

console.log(Car.abc());
