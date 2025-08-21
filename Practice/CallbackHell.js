function add(p1,p2,cb)
{
    cb(p1 + p2);
}

function sub(p1,p2,cb)
{
    cb(p1 - p2);
}

function mul(p1,p2,cb)
{
    cb(p1 * p2);
}

function div(p1,p2,cb)
{
    cb(p1 / p2);
}

let call = add(24,36,(ad) => {
    sub(ad,22,(sb) => {
        mul(sb,4,(ml) => {
            div(ml,2,(dv) => {
                console.log(dv);
            });
        });
    });
});