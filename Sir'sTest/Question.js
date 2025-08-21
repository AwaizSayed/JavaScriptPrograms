//Create a function Which accepts array and returns it reverse but function should be in promise without using arra method.

function arrrev(arr)
{
    return new Promise((res,rej)=>
    {

        if(!Array.isArray(arr))
        {
            rej("Please pass a proper a array");
        }

        let rev = [];

        for(let i = arr.length - 1;i>=0;i--)
        {
            rev.push(arr[i]);
        }

        res(rev);

    });
}

// let revarr = arrrev([1,'a','b']);
arrrev([1,'a','b']).then((res)=>{console.log(res)}).catch((err)=>{console.log(err)});