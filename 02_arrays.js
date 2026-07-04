const marvel_heros = ["Ironman","Thor","Spiderman"]
const dc_heros = ["Superman","Flash","Batman"]

// marvel_heros.push(dc_heros)
// console.log(marvel_heros) not good way to merge the arrays 

// const allhero = marvel_heros.concat(dc_heros)
// console.log(allhero)

const allhero = [...marvel_heros,...dc_heros]
console.log(allhero)

const anotherArr = [1,2,3,[4,5,6],7,[6,7,[4,5]]]

const myArr = anotherArr.flat(Infinity)
console.log(myArr)


console.log(Array.isArray("Ruchit"))
console.log(Array.from("Ruchit")) // convert to  an array 
console.log(Array.from({name:"Ruchit"}))// object into array return empty arrays as not defined whter keys or value 
score1 = 100
score2 = 200
score3 = 300
console.log(Array.of(score1,score2,score3))
