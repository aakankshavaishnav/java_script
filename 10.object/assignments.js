// // Create an object named book with three properties: title, author, and pages.
// let book3 = {
//     title: "1984",
//     author: "George Orwell"
// };
// let book4 = new Book("Brave New World", "Aldous Huxley");
// console.log(book3);
// console.log(book4);

// Create an object that stores a string, a number, and a boolean value.

// Access and print the name and age of a student object using dot notation.
// let info={
//     name: "lilly",
//     age :34
// }
// console.log(info["name"])
// console.log(info.age)

// // Store a property name in a variable and access its value using that variable.
// let property ={
//     name:"coco",
//     age:49
// }
// console.log(property.age)

// // Create an object with five properties and print all values using both dot and bracket notation.
// let prp={
//     name:"cococ",
//     age : 46,
//     color :"redd",
//     subject : "js ",
//     rid : "mol"
// }
// console.log(prp.rid)
// console.log(prp["age"])


// // Write code that correctly accesses a property when the key is stored in a variable (show both correct and incorrect ways).
// let key = "name";

// // Correct: use bracket notation to evaluate the variable's value.
// console.log(property[key]); // "coco"

// // Incorrect: dot notation treats `key` as the literal property name.
// console.log(property.key); // undefined


// // Section 5: Adding New Properties
// // Create an object with two properties and then add a third property to it.
// let uy ={
//     n :"rs",
//     huy : "rys",
//     hnn :"yus"
// }
// uy.course="cse";
// uy["batch"]="5646";
// console.log(uy)


// let cars ={
//     car: "maruti",
//     model:2046,
//     color : "black",

// }
// cars.model="hyundai";
// console.log(cars)

// // Section 7: Deleting Properties
// // Delete one property from a student object and print the object.
// let colurs ={
//     name : "wolf",
//     color : "yellow",
//     model :"565"

// }
// delete colurs.color
// console.log(colurs)



// // =======objects can store anything
// // q1
// let ar ={
//     name : "rashi",
//     age : 45,
//     getinfo: function(){
//        return this.age +"is eligible"
//     }
// }
// console.log(ar.getinfo())

// // q2
// let ob ={
//     title :"javascript",
//     duration:90,
//     instructor :{
//         name :"vik",
//         exp :78
//     },
//     getinfo:function(){
//         return this.tittle +"year of "+ this.exp
//     }
// }
// console.log(ob.getinfo())

// // METHODS & THIS KEYWORD
// const student = {
//     name: "Kavya",
//     marks: 90,
//     greet: function() {
//         return "Hello, " + this.name;
//     },
//     getStatus: function() {
//         if (this.marks >= 80) {
//             return this.name + " is doing great!";
//         }
//         return this.name + " needs more practice.";
//     }
// };

// console.log(student.greet());      // Hello, Kavya
// console.log(student.getStatus());  // Kavya is doing great!
// let ary ={
//     name :"coc",
//     marks :78,
//     get:function(){
//         return this.name +"-maths no."+ this.marks 
//     }

// }
// console.log(ary.get())

// // Create a student object with a method getDetails that returns name and marks using this.

// // Create a student object with at least four properties. Use a for...in loop to print only the values (not the keys) of all properties.
// let std={
//     name:"totoro",
//     marks :67,
//     grade :"B",
//     getDetail:function(){
//         return this.name +"asasa"
//     }
// }
// console.log(std.getDetail())

// // ================
// // write method that checks whether a student has passed (marks >=40)using this
// let stud={
    
// }

// let studentProfile={
//     name:"sarah",
//     age :19,
//     marks :[46,78,90],
//     getAverage(){
//         let total=0;
//         for (let i=0; i<this.marks.length;i++){
//             total+=this.marks[i]
//         }
//         let avg=total/this.marks.length
//         return avg;
//     }
// }
// console.log(studentProfile.getAverage())
// //=====================

// // Q=1: Create a book object and print all values

// let book = {
//     title: "Atomic Habits",
//     author: "James Clear",
//     price: 450
// };

// console.log("Title:", book.title);
// console.log("Author:", book.author);
// console.log("Price:", book.price);


// // Q=2: Add discountedPrice() method

// let book2 = {
//     title: "Atomic Habits",
//     author: "James Clear",
//     price: 450,

//     discountedPrice: function() {
//         return this.price - 50;
//     }
// };

// console.log("Discounted Price:", book2.discountedPrice());


// // Q=3: Create an array of 5 student objects

// let students = [
//     { name: "Rashi", marks: 85 },
//     { name: "Aarushi", marks: 90 },
//     { name: "Rahul", marks: 78 },
//     { name: "Priya", marks: 92 },
//     { name: "Aman", marks: 80 }
// ];

// for (let i = 0; i < students.length; i++) {
//     console.log("Name:", students[i].name);
//     console.log("Marks:", students[i].marks);
// }


// // Q=4: Add address object inside each student

// let students2 = [
//     {
//         name: "Rashi",
//         marks: 85,
//         address: {
//             city: "Bilaspur",
//             state: "Chhattisgarh"
//         }
//     },
//     {
//         name: "Aarushi",
//         marks: 90,
//         address: {
//             city: "Raipur",
//             state: "Chhattisgarh"
//         }
//     },
//     {
//         name: "Rahul",
//         marks: 78,
//         address: {
//             city: "Delhi",
//             state: "Delhi"
//         }
//     },
//     {
//         name: "Priya",
//         marks: 92,
//         address: {
//             city: "Mumbai",
//             state: "Maharashtra"
//         }
//     },
//     {
//         name: "Aman",
//         marks: 80,
//         address: {
//             city: "Pune",
//             state: "Maharashtra"
//         }
//     }
// ];

// for (let i = 0; i < students2.length; i++) {
//     console.log("Name:", students2[i].name);
//     console.log("Marks:", students2[i].marks);
//     console.log("City:", students2[i].address.city);
//     console.log("State:", students2[i].address.state);
// }


// // Q=5: Create a course object

// let course = {
//     name: "JavaScript",
//     duration: "3 Months",
//     topics: ["Variables", "Arrays", "Objects", "Functions"],
//     instructor: {
//         name: "Rahul Sharma",
//         age: 30
//     }
// };

// console.log("Course Name:", course.name);
// console.log("Duration:", course.duration);
// console.log("Topics:", course.topics);
// console.log("Instructor Name:", course.instructor.name);


// Section 10: Looping Through an Object
// Use a for...in loop to print all keys of an object.
// let cour={
//     name:"rashi",
//     class:4,
// };
// for (let key in cour){
//     console.log(key+":",cour[key]);
// }
// Use a for...in loop to print all keys of an object.



// Write a for...in loop that prints both key and value in the format key: value.
// let student={
//     y:"yutt",
//     yu:9,
// }
// for(let key in student){
//     console.log(`${key}: ${student[key]}`);
// }

// Count the total number of properties in an object using a for...in loop.
let coun ={
    name :"yt",
    to:6,
}
count=0
for(let key in coun){
    count++
}
console.log(count)
// Write a loop that prints only those properties whose values are numbers.
let u={
    m:"ohk",
    b:9
}
for(let key in u){
    console.log(u.b)
}
// NESTED OBJECT

// Create a student object that contains an address object with city and pincode.
let student={
    course:"javascript",
    duration:4,
    address  
}
// Access and print the city from a nested address object.
let ac:""

// Create a company object with a nested address and an array of employees.
// Use a for...in loop to print all properties of a nested object.
// Create a deeply nested object (object inside object inside object) and access the innermost value.