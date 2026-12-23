count=10
let timer =setInterval(()=>{
    console.log(count)
    if(count ==0){
        clearInterval(timer)
    }
    count -=1
    
},1000)