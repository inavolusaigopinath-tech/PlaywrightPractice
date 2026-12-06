numbers = [10,20,30,40]

console.log(numbers.includes(200))
console.log(numbers.includes(20))

//indexOf ==> returns index
console.log(numbers.indexOf(200))

//
console.log(numbers.find(x=>x>25))

console.log(numbers.findIndex(x=>x>25))

console.log(numbers.findLastIndex(x=>x>20))

console.log(numbers.findLast(x=>x>25))