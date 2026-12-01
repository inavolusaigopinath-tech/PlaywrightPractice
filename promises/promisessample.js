// promises
// 3 states : pending, resolved/fulfilment . rejected/error

// promises in java is sply designed for async calls 


// you place a order : promises is created 
// prepare food : pending/ in progress
///food deliverd: resolved state
// cancel the order: rejected state/error

let mypromise = new Promise((resolve,reject)=>{
    let success = false
    if(success){
        resolve('task completed')
    }
    else
    {
        reject('task not completed')
    }
})

mypromise.then((result)=>{
    console.log(result)
})
.catch((error)=>{
    console.log(error)
})