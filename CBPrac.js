function awaiz(p1,p2,cb)
{
    sum = p1 + cb;
    p2(sum);
}
let a = (result) =>
{
    console.log(result);
}
awaiz(12,a,34);