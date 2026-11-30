<<<<<<< HEAD
let add = (a,b) =>  a+b
// console.log(add(10,20))

let sub = (a,b) => a-b

function cal(a,b,callback){
    console.log(callback(a,b))
}

cal(10,20, add)
cal(20,10, sub)


let launchbroswer = (browser) => {
    console.log(`browser is : ${browser}`)
    switch(browser.trim().toLowerCase()){
        case 'chrome': 
            console.log('launching chrome')
            break;
        case 'edge': 
            console.log('launching edge')
            break;
        case 'firefox': 
            console.log('launching firefox')
            break;
        case 'opera': 
            console.log('launching opera')
            break;
        default:
            console.log("Not a valid broswer")

    }
}
 
function launch(browsername, callback){
  callback(browsername)
}

launch('chrome', launchbroswer)
=======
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
>>>>>>> d7b3beb7719531b42cb968b2751297608dc93ed8
