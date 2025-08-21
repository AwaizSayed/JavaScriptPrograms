str = "abcdefghijklmnopqrstuvwxyz";
arr = [];
fs = "";

th = "";


otp = 1;
ind = 0;
checker = 1;

for(let i of str)
{
    
    if(otp % 2 != 0)
    {
        if(fs.length != 2)
        {
            fs += i;
            
        }
        
            arr[arr.length]= fs;
            fs = i;

        
    }
    else
    {
        if(th.length != 2)
        {
            th += i;
        }
        else
        {
            arr[arr.length] = th;
            th = i;
        }
        
    }

    otp++

}
console.log(arr);
