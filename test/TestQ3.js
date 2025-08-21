function largestswap(p)
{
    if(typeof(p)!= "number") return 

    let d=p+''
    let rever=[]
    for(let i =d.length-1 ; i>=0 ;i--){
        
        rever[rever.length] = d[i]
    }
    rever=rever.join('')*1
  
    if(p<rever) return false
    
    if(p>rever) return true
    

}
console.log(largestswap(35))
console.log(largestswap(41))