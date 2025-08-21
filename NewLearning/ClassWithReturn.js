class ClassWithParamiterizedFunction
{
    ageTeller(bornYear,currentYear)
    {
        return (currentYear-bornYear);
    }
}

let objClassWithParamiterizedFunction = new ClassWithParamiterizedFunction();
let age = objClassWithParamiterizedFunction.ageTeller(2004,2024);
console.log(age);

class Score
{
    run = 200;
    inn = 7;
}

let objScore = new Score();
console.log(objScore.run);
console.log(objScore.inn);
