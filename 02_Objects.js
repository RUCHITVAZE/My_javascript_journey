//singleton Object created using constructor 

// const tinderUser = new Object() //singleton Object 
const tinderUser = {} // non signleton or object literal
tinderUser.id ="123abc"
tinderUser.name ="ruchit"
tinderUser.isLoggedIn = false

// console.log(tinderUser)


const regularUser = {
    email: "some@gmail.com",
    fullname :{
        userfullname:{
            firstname: "ruchit",
            lastname: "vaze"
        }
    }
}
// console.log(regularUser.fullname.userfullname.firstname);
//joining different Objects
const obj1 = {1:"a",2:"b"}  
const obj2 = {3:"a",4:"b"}  
// const obj3 = Object.assign({},obj1,obj2)
const obj3 = {...obj1,...obj2}
// console.log(obj3)




const users = [
    {
        id: 1,
        email:"h@gamil.com"
    }
]
console.log(tinderUser);
console.log(tinderUser.hasOwnProperty);
console.log(Object.keys(tinderUser));