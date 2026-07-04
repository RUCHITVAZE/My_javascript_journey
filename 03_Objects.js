// Object Deconstucture

const course = {
    coursename:"javascript",
    price:999,
    courseInstructor:"hitesh"
}
course.courseInstructor

const {courseInstructor:instructor} = course 
console.log(instructor)

//react com
const navbar = ({company}/* obj desturcture */) => {
}
navbar(company = "ruchit")

//api concept 
//json
// {
//     "coursename":"javascript",
//     "price":999,
//     "courseInstructor":"hitesh"
// }