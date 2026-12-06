let emp = {
    name: 'gopi',
    age : 27,
    gender: 'male'
}

function test(obj){
    console.log(obj.name)
    obj.name = 'gopinath'
    console.log(obj.name)

}

test(emp)
console.log(emp)