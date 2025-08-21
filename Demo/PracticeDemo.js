function add(p1,p2)
{
    return p1 + p2;
}

function mul(p1,p2)
{
    return p1 * p2;
}

function div(p1,p2)
{
    return p1 / p2;
}

function sub(p1,p2)
{
    return p1 - p2;
}

let name = "Albaz";

module.exports = {
    addition:add,
    subtraction:sub,
    multiplication:mul,
    division:div,
    nameA:name
};