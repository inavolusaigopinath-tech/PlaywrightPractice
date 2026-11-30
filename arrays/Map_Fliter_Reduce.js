// Map function
//transform every element of array

numbers = [10,20,30,40,50]
// console.log(numbers.length)

// for(let i = 0; i<numbers.length; i++){
//     numbers[i] = numbers[i]*2
// }
// console.log(numbers)// original array getting changed

let newArray = numbers.map(e=>e*2);

console.log(newArray)
console.log(numbers)

let names = ['Gopi','Susila','Susmita']
let newnames = names.map(e=>e.toLowerCase());
console.log(newnames)

