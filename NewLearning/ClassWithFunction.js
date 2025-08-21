class ClassWithFunction
{
    hi()
    {
        console.log('hi');
        return 'hello Saubhan';
    }
}

let objCWF = new ClassWithFunction();

let val = objCWF.hi();
console.log(val);