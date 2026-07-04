//  *******************  OBJECTS IN JAVASCRIPT ******************* //

//singleton 


// object Literals 

const mySym = Symbol("key1")
const Jsuser = {
    name:"Ruchit",
    [mySym]:"mykey1",
    "full name":"Ruchit Vaze",
    age: 21,
    location:"Mumbai",
    email:"ruchit@gmail.com",
    islogin: false,
    lastLoginDays:["Monday","Sunday"]
}
// console.log(Jsuser.name);
// console.log(Jsuser[mySym]);
// console.log(Jsuser["full name"])

// changing value in object 
Jsuser.email = "ruchit@google.com" 
//Freezing an Object 
// Object.freeze(Jsuser)


Jsuser.greeting = function(){
    console.log("Hello Js User")
}

console.log(Jsuser.greeting());
Jsuser.greetingtwo = function(){
    console.log(`Hello, ${this.name}`)
}

console.log(Jsuser.greetingtwo());
