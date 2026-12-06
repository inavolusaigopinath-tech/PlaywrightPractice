//reduce
//combing everything into single value
//returns single value

let prices =[1.0,20.5,3.3,4.5]
let result = 0;
for (let i=0; i<prices.length;i++){
    result = result+prices[i]
}
console.log(result)

let total = prices.reduce((Sum,n)=>Sum+n, -1)
console.log(total)

console.log('-----------------')

let arrayadd = ['anitha','7g','brundavanam colony','chennai','india']
let address = arrayadd.reduce((first,last)=>first+last+'\n','')
  console.log(address);

