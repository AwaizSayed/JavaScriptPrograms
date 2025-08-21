// //-----------------------------------------class-----------------------------------------
// class Add{
//     static name = "";
//     static age = 0;
//     static sal = 0;
//     static role = "";

//     constructor(n,a,s,r)
//     {
//         this.name = n;
//         this.age = a;
//         this.sal = s;
//         this.role = r;
//     }

//     update(n,a,s,r)
//     {
//         this.name = n;
//         this.age = a;
// //         this.sal = s;
// //         this.role = r;
// //     }

// //     static display(func)
// //     {
// //         return(func(this.name,this.age,this.sal,this.role));
// //     }

// // }

// // let add = new Add("Awaiz",19,12000,"Backend Engineer");
// // Add.display((n,a,s,r)=>{
// //     console.log(n + " " + a + " " + s + " " + r);
// // });
// // // console.log(add.name);



// class Pvtstat
// {
//     static #name = "no name";
//     static #age = 12;

//     static upd(n,a)
//     {
//         this.#name = n;
//         this.#age = a;
//     }
    
//     static disp1()
//     {
//         return({name:this.#name,age:this.#age});
//     }

// }

// let ps = new Pvtstat();
// Pvtstat.upd("Awaiz",19);
// console.log(Pvtstat.disp1());

// class abc
// {
//     static name = "hello";

//     disp(n)
//     {
//         abc.name = n;
//         return(abc.name);
//     }

// }

// let cls1 = new abc();
// // console.log(cls1.disp("Awaiz"));

// class hello{
//     #name = "no Name";

//     disp()
//     {
//         return(this.#name);
//     }
// }

// let abc = new hello();
// abc.name = 12;
// console.log(abc.disp());

function add(p1,p2,cb)
{
    return setTimeout(()=>
    {
        if(typeof(p1) != "number")
        {
            return(cb("Please pass proper data"));
        }
        let result = p1 + p2;
        return(cb(null,result));
    },2000);
    
}

// add(12,34,(err,data)=>{

//     if(err)
//     {
//         return console.log(err);
//     }
//     return console.log(data);
// });

function prom2(p1,p2)
{
    return new Promise((res,rej)=>{

        add(p1,p2,(err,data)=>{

            if(err)
            {
                return(rej(err));
            }
            return(res(data));

        });

    });
}

// prom2("h",8).then((d)=>{console.log(d);}).catch((err)=>{console.log(err);});

async function execute()
{
    let add1 = await prom2(2,6).catch((err) => {return(err)});
    
    console.log(add1);
    
}
execute();

// function prom1(p1,p2)
// {
//     return new Promise((res,rej)=>{

//         setTimeout(() => 
//         {
//             if(typeof(p1) != "number")
//             {
//                 return rej("Please pass proper data");
//             }
//             let result = p1 + p2;
//             return res(result);
//         },2000);

//     });
// }

// prom1(12,34).then((d1)=>{console.log(d1);}).catch((err)=>{console.log(err);});


