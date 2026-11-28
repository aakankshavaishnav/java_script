const students = [
    { name: "Neha", marks: 85 },
    { name: "Raj", marks: 90 },
    { name: "Amit", marks: 92 }
];

for (let i = 0; i < students.length; i++) {
    console.log(students[i].name, students[i].marks);
}

let game = [
    {name: "gta", genre: "action", rating: "6.7"},
    {name: "gta 2", genre: "action2", rating: "4.7"},
    {name: "gta 3", genre: "action3", rating: "9.7"},
];

for (let i=0; i<=game.length-1; i++){
    console.log("name of the game =>", game[i].name),
    console.log("genre of the game =>", game[i].genre),
    console.log("rating of the game =>", game[i].rating)
    console.log("----------")
}

let products = [
    {name: "rice", category: "grocery", price: 789},
    {name: "screwdriver", category: "tool", price: 965},
    {name: "r-c car", category: "toy", price: 2510},
    {name: "apple", category: "fruit", price: 7550}
];

for (let i=0; i<=products.length-1; i++){
    console.log("name of the product =>", products[i].name),
    console.log("category of the product =>", products[i].category),
    console.log("price of the product =>", products[i].price)
    console.log("---------------------")
}


let students = [
    { name: "Neha", marks: 85 },
    { name: "Raj", marks: 90 },
    { name: "Amit", marks: 92 }
];

let highest=students[0].marks;
let topper=students[0],name;

for (let i = 0; i < students.length; i++) {
    if(students[i].marks>highest){
        highest=students[i].marks,
        topper=students[i].name
    }
}

console.log("topper",topper)
console.log("highest marks:",highest)


let book={
    book1: "lucifer",
    book2: "dshvj"
}

let arr=[
    {name: "a", author: "person1"},
    {name: "b", author: "person2"}
]

console.log(book)
console.log(arr)


//checking properties
let students={
    name: "vie",
    college: "SU",
    age: 18
}

console.log("college" in students)
console.log("lola" in students)

let keys= Object.keys(students);
console.log(keys)

let values=Object.values(students);
console.log(values)

console.log(students.hasOwnProperty("age"));


const student = {
    name: "Sarah",
    scores: [85, 92, 88],
    getAverage: function() {
        let total = 0;
        for (let i = 0; i < this.scores.length; i++) {
            total += this.scores[i];
        }
        return total / this.scores.length;
    }
};

console.log(student.getAverage());

let data={
    name: "lily"
}

let key ="name";
console.log(data[key])

let details={
    "first name" : "lillyh"
}

console.log(details["first name"])


let menu={
    10 : "Pizza",
    2  : "coffee",
    name : "codingGita"
}

let keysArr=Object.keys(menu);
console.log(keysArr)

let data=[
    {city: "Ahmedabad", temp:[23,45,24]},
    {city: "delhi", temp:[13,57,89]}
]

console.log(data[0].temp[1])


let profile={
    name: "vie",
    greet(){
        return "hello I am , "+this.name;
    }
}

console.log(profile.greet())
console.log(profile.hasOwnProperty("age"))


let detachedGreet = profile.greet;
console.log(detachedGreet())


let book={
    title: "black",
    author: "robert",
    price: 3456
}

console.log(book.title)
console.log(book.author)
console.log(book.price)

let prac={
    price:678,
    discountedPrice(){
        return this.price-50
    }
}

console.log(prac.discountedPrice())

let students = [
  { name: "Aarav", marks: 88 },
  { name: "Diya", marks: 94 },
  { name: "Rohan", marks: 76 },
  { name: "Ananya", marks: 91 },
  { name: "Kabir", marks: 82 }
];

for (let i = 0; i < students.length; i++) {
  console.log(`Name: ${students[i].name}, Marks: ${students[i].marks}`);
  students[i].address={
    city: "ahmedabad",
    pin:87349
  }
}

console.log(students)

let course={
    name: "CSE",
    duration: 67,
    topics: ["maths", "js","react"],
    instructor:{
        name: "vie"
    }
}

console.log(course.instructor.name)


// 0. Primitive data types are stored the value

let a=10;
let b=a;

console.log(a)
console.log(b)


// 1. Object is ref Dt => (Non primitive DT called by reference address))

let a={
    name: "suyash"
}

let b=a;
b.name="suyog"
console.log(b);
console.log(a);

let a={
    name: "suyash"
}

let b={}
b.name="suyog"

// let b={...a}
// b.name="suyog"

console.log(a)
console.log(b)

let a={
    name:"vie",
    age:18
}

let b=a;

console.log(a===b)

// 4. changes through any reference affect the same object

var student1={
    name: "vie",
    marks: 78
};

var student2=student1;

student2.name="arush"
student2.marks=67;


console.log(student1)
console.log(student2)
console.log(student1==student2)

// 7. how to truly copy an object

let profile={
    name: "vie",
    age: 18
}

let data={};

data.name=profile.name
data.age=profile.age
console.log(data)

// data.age=25
console.log(data,profile)



let profile={
    name:"coco",
    age: 18,
    city: "patna"
}

let data={...profile}
data.country="india";
console.log(data,profile)