class Car{
    seat=4;
    engine="1200cc";
    color="White"
    brand="Volvo";
    model="ecomodel"

    forward(){
        return "moving forward"
    }

    Reverse(){
        return "Reverse"
    }

}
let ertica= new Car()
ertica.seat=7
ertica.color="blue"
ertica.model="default"

let ecosport= new Car()
ecosport.seat=5
ecosport.engine="1300cc"
console.log(ertica)
