const username = "Arjun";
const age = 19;
const address = "kalol";

// const student = {
//   name,
//   age
// };
// console.log(student)

const user={
    name:username,
    age,
    city:"kalol"
}
console.log(user)

function createCar(brand,model,type){
    return {brand,model,type}
}
let car1=createCar("toyota","fortuner","petrol")
let car3=createCar("toyota","bmw","petrol")
let car2=createCar("toyota","thar","petrol")
console.log(car1,car2)
// let name = "Adarsh";
// let age = "18";
// let city = "ahmedabad",

// const student = {,age,city}
// console.log(studnt)

// let username = "Adarsh";
// let age = "18";
// let address = "kalol gandhinagar"

// const user = {
//    username,
//     age,
//     city:address.split(",")[0]
// }
// console.log(user)


// function createCars(brand,model,type){
//     return {brand,model,type}
// }
// let car1 = createCars("toyato","fortuner","petrl");
// let car2 = createCars("tata","Heron","disel");
// console.log(car1,car2)

// const user = {
//     name:"aman",
//     userInfo: function(){
//         return `Hi, I am $(this.name)`
//     }
// }
// console.log(user.userInfo());


// let key = "age";
// const student={
//     name:"amit",
//     age:21,
//     city:"kalol"
// }
// console.log(student)

let n=1

let cafe={
    ["menu_no_"+(n)]:"burger",
    ["menu_no_"+(n+1)]:"pizza",
    ["menu_no_"+(n+2)]:"pasta"
}
console.log(cafe)