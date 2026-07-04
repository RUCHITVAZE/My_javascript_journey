// Arrays 
// create a shallow copy of an obj is copy whose properties share the same reference as that of the source 
// while deep dont share the referencs 
const myArr  =[1,2,3,4,5]
const myArr2 = ["ruchit","priti"]
const myArr3 = new Array(1,2,3,4,5)

// Arrays Method 
myArr.push(6)
myArr.pop()
myArr.unshift(9)
// myArr.shift()
console.log(myArr.includes(9)); // boolean value 
console.log(myArr.indexOf(3))
const newArr = myArr.join()
console.log(myArr);
console.log(newArr); // array converted to string 

slice & splice
console.log("A" , myArr);

const myn1 = myArr.slice(1,3)

console.log(myn1);

console.log("B" , myArr);
const myn2 = myArr.splice(1,3)
console.log("C", myArr)
console.log(myn2);
