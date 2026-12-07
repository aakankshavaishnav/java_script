// // const student = {
// //     name: "Alice",
// //     age: 18,
// //     marks: 92
// // };

// // // let product={
// //     name:"samsung",
// //     price:2000
// //     manufacturer:"samsung"  
// // }
// // function car (name, year, color){
// //     this.name=name;
// //     this.year=year;
// //     this.color=color;
// // }
// // let car1=new car ("BMW", 2020, "black");
// // let car2=new car ("Audi", 2021, "white");
// // console.log(car1);
// // console.log(car2);

// // // Create a constructor function named Book that accepts two parameters: title and author. Using this constructor, create two book objects and print both objects.
// // function Book(title, author) {
// //     this.title = title;
// //     this.author = author;
// // }
// // let book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald");
// // let book2 = new Book("To Kill a Mockingbird", "Harper Lee");
// // console.log(book1);
// // console.log(book2);


// // // Create a student object using Method 2 (new Object()). Add the properties name, age, and course to it and print the final object.
// // let student = new Object(); 
// // student.name = "John";
// // student.age = 20;
// // student.course = "Computer Science";
// // console.log(student);   

// // // Create the same book information once using an object literal and once using the constructor function. Compare both approaches by printing the results.
// // let book3 = {
// //     title: "1984",
// //     author: "George Orwell"
// // };
// // let book4 = new Book("Brave New World", "Aldous Huxley");
// // console.log(book3);
// // console.log(book4);

// // function Person(name, age) {
// //     this.name = name;
// //     this.age = age;
// // }
// // let person1=new Person("Alice", 25);
// // let person2=new Person("Bob", 30);
// // console.log(person1);
// // console.log(person2);

// // let person ={
// //     username :"coco5656",
// //     "first name":"coco",
// //     "second name":"lilly",


// // }
// // console.log(person["username"])
// // console.log(person["first name"])

// // let students ={
// //     name:"villy",
// //     age:46,
// //     "color":"red"
// // }
// // console.log(students.name)
// // console.log(students["color"])

// // let prop = "favorite subject";
// // let student = {
// // 	"favorite subject": "Mathematics"
// // };
// // console.log(student[prop]);
// // let person = {
// //     name: "kill",
// //     age: 48
// // };

// // person.email = "rasi@2626";
// // person["phone number"] = 8777778;
// // console.log(person);


// // let r={
// //     name:"rashi",
// //     age : 17

// // }
// // r.eamil="yye@452542"
// // r["phone number"]=76783344;
// // console.log(r)


// // let ={

// // }
// // r.eamil="yye@452542"
// // r["phone number"]=76783344;
// // console.log(r)

// const students = {
//     name: "David",
//     age: 18,
//     course: "CSE"
// };

// students.age = 19;
// students["name"] = "David Miller";

// console.log(students);

// const student = {
//     name: "Sneha",
//     age: 18,
//     course: "CSE"
// };

// delete student.age;
// console.log(student);   // age is removed

// // 8. Objects Can Store Anything (including methods)
// let course = {
//     title: "JavaScript",
//     duration: 30,
//     topics: ["Basics"],
//     getInfo() {
//         return "hello i am " + this.title
//     }
// }
// console.log(course.getInfo());

// let product = {
//     name: "Laptop",
//     colors: ["black", "silver", "gray"],
//     manufacturer: {
//         name: "Tech Company",
//         country: "Japan"
//     }
// };

// console.log(product.manufacturer.country);


// // Create a product object that contains: name, an array of available colors, and a nested manufacturer object with name and country. Print the manufacturer’s country.
// let products = {
//     name: "Dell",
//     colors: ["black", "red"],
//     manufacturer: {
//         name: "Dell Technologies",
//         country: "Japan"
//     },
//     getDetails() {
//         return this.name + " - " + this.manufacturer.name;
//     }
// };

// console.log(products.manufacturer.country);
// console.log(products.getDetails());

// let pro={
//     name :"samsung",
//     color : ["black ","red","blue"],
//     manufacturer :{
//         name : "samsung",
//         country :"south korea",
//     },
//     getDetails: function(){
//         return "this is manufucturer by "+this.manufacturer.name
//     }
// }
// console.log(pro.getDetails())


// let cours={
//     title:"python",
//     duration:30,
//     getinfo: function(){
//         return "this is a "+ this.duration
//     }
// }
// console.log(cours.getinfo())


// // Create a person object with properties firstName and lastName. Add a method called getFullName that returns the full name using this. Call the method and print the result.

// let person ={
//     firstName:"rashi",
//     lastName:"vaishnav",
//     getinfo : function(){
//         return "full name "+ this.firstName+this.lastName
//     }
// }
// console.log(person.getinfo())


// // Add another method named isAdult

// let isadult = {
//     name: "cooc",
//     age: 23,

//     isAdult: function() {
//         if (this.age >= 18) {
//             return true;
//         }
//         return false;
//     }
// }

// // }10. Looping Through an Object

// const student = {
//     name: "Karan",
//     age: 18,
//     course: "CSE"
// };

// // Using for...in
// for (let key in student) {
//     console.log(key + ":", student[key]);
// }

// // Create a student object with at least four properties. Use a for...in loop to print only the values (not the keys) of all properties.
//  studentInfo = {
// 	name: "Alex",
// 	age: 20,
// 	course: "Computer Science",
// 	grade: "A"
// };
// count =0

// for (let key in studentInfo) {
//     count++
	
// }console.log(count)
// ****************************************
// let pro = {
//     name: "samsung",
//     color: ["black", "red", "blue"],
//     age: 23,
//     country: "India"
// }

// let count = 0;

// for (let key in pro) {
//     count++;
// }

// console.log("Total properties:", count);
// let students = [
//     { name: "Neha", marks: 85 },
//     { name: "Raj", marks: 90 },
//     { name: "Amit", marks: 92 }
// ];

// for (let i = 0; i < students.length; i++) {
//     console.log(students[i].name, students[i].marks);
// }
// console.log(``)

// // Q=1

// let products = [
//     { name: "Laptop", price: 50000 },
//     { name: "Mobile", price: 20000 },
//     { name: "Headphones", price: 1500 },
//     { name: "Keyboard", price: 2500 }
// ];

// // Using for loop
// for (let i = 0; i < products.length; i++) {
//     console.log("Name:", products[i].name);
//     console.log("Price:", products[i].price);
// }


// let product =[
// 	{name : "laptop", price: 390},
// 	{name : "mouse", price:789},
// 	{name:"charger",price:755},
// ]
// for (let i=0;i<product.length;i++){
// 	console.log("name:", product[i].name);
// 	console.log("name:", product[i].price);
// }

// // ===========
// // From an array of student objects (each having name and marks), find and print the name of the student who has the highest marks.
// // Q=1

// // let student = [
// //     { name: "Rashi", marks: 85 },
// //     { name: "Aarushi", marks: 92 },
// //     { name: "Rahul", marks: 78 },
// //     { name: "Priya", marks: 95 }
// // ];

// // let highest = student[0];

// // for (let i = 0; i < student.length; i++) {
// //     if (student[i].marks > highest.marks) {
// //         highest = studens[i];
// //     }
// // }

// // console.log("Highest marks:", highest.name);
// // console.log("Marks:", highest.marks);


// // ==================

// let std =[
// 	{name :"rashi",marks :67},
// 	{name :"coco",marks :85},
// 	{name :"lilly",marks :78},
// ]
// let highest =0;
// let topper ="";
// for (let i=0; i<std.length;i++){
// 	if (std[i].marks>highest){
// 		highest=std[i].marks;
// 		topper=std[i].name
// 	}
		
// }
// console.log(topper)
// console.log(highest)

// console.log(std[1].name)
// Create one object that represents a single book and also create an array that contains three different book objects. Print both.
// 1. Single book object
// let book = {
//     name: "The Alchemist",
//     author: "Paulo Coelho",
//     price: 250
// };

// // 2. Array containing three book objects
// let books = [
//     {
//         name: "Harry Potter",
//         author: "J.K. Rowling",
//         price: 300
//     },
//     {
//         name: "The Alchemist",
//         author: "Paulo Coelho",
//         price: 250
//     },
//     {
//         name: "Wings of Fire",
//         author: "A.P.J. Abdul Kalam",
//         price: 200
//     }
// ];

// Print both
// console.log("Single Book:");
// console.log(book);

// console.log("Array of Books:");
// console.log(books);


// let stds ={
// 	name : "su",
// 	oc :"teacher",
// 	college :"suu"
// }
// // console.log("college" in stds)
// let keys =Object.keys(stds)
// console.log(keys)


// let student = {
//     name: "Rashi",
//     age: 19,
//     city: "Bilaspur",
//     course: "B.Tech"
// };

// // Print keys
// console.log(Object.keys(student));

// // Print values
// console.log(Object.values(student));

// // Print entries
// console.log(Object.entries(student));


// let students = {
//     name: "Rashi",
//     age: 19,
//     city: "Bilaspur"
// };

// if ("age" in students) {
//     console.log(students.age);
// }
// else {
//     console.log("Age not found");
// }

// let data =[
//     {city:"ahemdabad",temp:[35,45,67]},
//     {city:"surat",temp:[67,65,89]},
// ]
// console.log(data[0].temp[1])

// let book ={
//     title:"A",
//     author:"b",
//     price:898
// }
// console.log(book)

// // ===============
// let book2={
    

// }

// // ===================
// let arr=[
//     {name:"a",class:4},
//     {name:"b",class:5},
//     {name:"c",class:6},
//     {name:"d",class:8},
//     {name:"e",class:9},

// ]
// for(let i=0;i<arr.length;i++){
//     console.log("name:",arr[i].name,"marks:",arr[i].class)
// }


// let courseName ={
//     course:"javascript",
//     duration:4,
//     insturctor:{
//         name:"java",
//         class:9
//     }

//     }
//     console.log(courseName.insturctor)
// const a={
// 	name:"coco"
// }
// const b =Object.assign({},a)
// b.name="sham"
// console.log(a,b)


// const b={...a}
// b.name="sham"
// console.log(a,b)



// const arr1=["coco","lilly","totoro"]
// const arr2= arr1.slice(0,3)
// arr2[2]="gayu"
// console.log(arr1,arr2)

// // // USING SPREAD OPERATOR
// const arr3 = [...arr1];
// arr3[0] = "ko";
// console.log(arr1);       // [10, 20, 30]


// jason format

// var person={
// 	name:"can",
// 	age:43,
// 	city:"japan"
// }
// {
//     "name": "Ravi",
//     "age": 23,
//     "city": "Jaipur"
// }


// let student ={
// 	name:"sneha",
// 	age:89
// };
// let jsonobj=JSON.stringify(student)
// console.log(jsonobj)

// let jsonData=`{"name":"snea","marks":78}`
// let students=JSON.parse(jsonData)
// console.log(jsonData,student)

// const profile2=JSON.parse(JSON.stringify(profile1))

// let info={
// 	username:"coco",
// 	"first name":"coco",
// 	"second name":"lilly",
// 	address :{
// 		city:"bilaspur",
// 		state:"chhattisgarh"
// 	},
// 	authentication:{
// 		date:68,
// 		Note:78776
		
// 	}
// }
// info.address.city="raipur"
// console.log(info)
// console.log(info.address.city)
// delete info.address.state
// console.log(info)


// for (let key in info.address){
// 	console.log(key,info.authentication)
// }	


// let institute={
// 	name:"codingGita",
// 	"dept":{
// 		name:"cse",
// 		student:[
// 			{name:"rashi",age:23},	
// 			{name:"lilly",age:45},
// 			{name:"coco",age:67}	
// 		]
// 	}
// }	
// for (let i =0;i<institute.dept.student.length;i++){
// 	console.log(institute.dept.student[i].name)
// }	

let info = [
    { category: "fashion", total: 3000 },
    { category: "fashion", total: 2000 },
	{category:"electronics",total:7000}
];

let result = [];

for (let i = 0; i < info.length; i++) {
    let found = false;

    for (let j = 0; j < result.length; j++) {
        if (info[i].category === result[j].category) {
            result[j].total += info[i].total;
            found = true;
        }
    }

    if (found === false) {
        result.push(info[i]);
    }
}

console.log(result);