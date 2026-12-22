// spread=>
let subject = ["coco", "html", "js"];
let tech = [...subject];
console.log(tech)

// merge the array
let a=[1,2,3,4]
let b=[3,4,5,6]
let obj=[...a,...b]
console.log(obj)

// Add element
let arr = [1, 2, 3];
let result = [0, ...arr, 4];     // [0, 1, 2, 3, 4]
console.log(result)

//String → Array

let name="cocomelom"
let letetrs =[...name]
console.log(letetrs)

let user={
    name:"santosh",
    age:56,
    isLogged:true,


}
console.log(user)

// copy object
let studentInfo={
    age:45,
    name:"coco",
    city:"kalol"

}
studentInfo[name]="totoro"
console.log(studentInfo)

let num=[34,5,6,78,]
console.log(Math.min(...num))

// 
let student = {
  name: "melon",
  age: 18,
  branch: "CSE",
  city: "Ahmedabad"
};

let { name: studentName, ...details } = student;

console.log(studentName); 
console.log(details);  

// ===============
// object literals
