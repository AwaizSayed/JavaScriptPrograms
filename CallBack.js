function add(p1,p2,CB)
{
    let result = p1+p2;
    CB(result);
}
let a = (data) =>
{
    console.log(data);
    
}
add(12,34,a);