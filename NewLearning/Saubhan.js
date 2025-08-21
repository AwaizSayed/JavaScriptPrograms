let Saubhan = {age:19,childOf:'Ansar',Address:'Panvel',Qualification:'BSC(IT)'}//data

function addAtSaubhan(dataName,dataValue)
{
    Saubhan[dataName] = dataValue;
}

function removeFromSaubhan(dataName)
{
    delete Saubhan[dataName];
}


console.log(Saubhan);
addAtSaubhan('School','BMC');
console.log(Saubhan);
addAtSaubhan('friend','Awaiz');
console.log(Saubhan);
removeFromSaubhan('friend');
console.log(Saubhan);


let str = "soban"
console.log(str+123);

let temp = 21;
if(temp > 20)
{
    console.log('Hot day');
}
else
{
    console.log('cold day');
};

let obj={a:"1",b:"2",c:3}
obj.d= parseInt(obj.a) + parseInt(obj.b) + obj.c;
console.log(obj);