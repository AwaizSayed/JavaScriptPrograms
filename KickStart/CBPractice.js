function add(p1,p2,cb)
{

    setTimeout(()=>{

        let result = p1+p2;
        return(cb(null,result));

    },2000);

}

add(10,20,(err,data)=>{

    if(err)
    {
        return console.log(err);
    }

    console.log(data);

});