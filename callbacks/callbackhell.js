function login(user, callback){
    console.log(user +'logging in...')
    setTimeout(()=>{
        console.log('login successfully')
        callback()
    }, 1000)
}

function getprofile(callback){
    console.log('loading profile')
    setTimeout(()=>{
        console.log('profile loaded')
        callback()
    }, 2000)
}

function orders(callback){
    console.log('loading orders')
    setTimeout(()=>{
        console.log('orders loaded')
        callback()
    }, 1000)
}


login('gopi', ()=>{
    getprofile(()=>{
        orders(()=>{
            console.log('done')
        })
    })
})
