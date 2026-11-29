let add =(a,b)=>a+b
//console.log(add(10,20))

let sub =(a,b)=>a-b
//console.log(sub(10,20))

let mul =(a,b)=>a*b
//console.log(mul(10,20))

let div =(a,b)=>a/b
//console.log(div(10,20))

function cal(a,b,callback){
    console.log(callback(a,b,add))
}

cal(10,20,add)
cal(10,20,sub)
cal(10,20,mul)
cal(10,20,div)
