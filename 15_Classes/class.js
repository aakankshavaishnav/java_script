// SYNTAX
class ClassName {
    constructor() {
        // properties
    }

    method1() {
        // method logic
    }
}
// ===================== EXAMPLE ===============================

// class studentName{
//     constructor(name,age,city){
//         this.name=name
//         this.age=age
//         this.city=city
//     }
//     introduce(){
//         console.log(`hi i am ${this.name}`)
//     }
//     greet(){
//         console.log(`SHE IS HELL WHO IS HELL ${this.name}`)
//     }
// }
// let s1=new studentName("rish",19,"mars")
// console.log(s1.name)
// s1.introduce();
// // another example

// let s2=new studentName("RASHI",18,"venus")
// console.log(s2.age)
// s2.greet()


// class -- created object ---instancecs
// 2. What is Inheritance?
// Inheritance means acquiring properties and methods of one class into another class.

class person {
    constructor(name,age){
        this.name=name
        this.age=age

    }
    greet(){
        console.log(`Hello I Am ${this.name}, age is ${this.age}`)
    }
}
class subPerson extends person{

}
let obj = new subPerson ("rish",18)
console.log(obj.name, obj.age)
obj.greet()


// super => call the parent construsor
// The super() keyword is used to call the constructor of the parent class.

class employee {
    constructor(name, employeeId, department) {
        this.name = name
        this.employeeId = employeeId
        this.department = department
    }
    info() {
        console.log(`this is the info of employee:  ${this.name}, ${this.employeeId}, ${this.department}`)
    }
}

class childManager extends employee {
    constructor(name, employeeId, department, salary) {
        super(name, employeeId, department)   // runs the parent constructor
        this.salary = salary                  // child's own property
    }
    display() {
        console.log(this.name)
        console.log(this.salary)
    }
}

const s7 = new childManager("coco", 89898, "tech", 50000)
s7.display()   // coco, 50000
s7.info()      // this is the info coco, 89898, 



// method overhiding
class parent {
    introduce(){
        console.log("hii , i am parent")
    }
}
class child extends parent{
    introduce(){
        console.log("hi i am child")
    }
}
let c1 =new child ()
c1.introduce()


// 
class parentt{
    introduce(){
        console.log("hi i am parent ")
    }
}
class student extends parentt{
    introduce(){
        console.log("hi i am students ")
    }
}

let c2=new student()
c2.introduce


// 5. Types of Inheritance in JavaScript
class notification {
    send (){
        console.log("send notifiation")
    }
}
class emailNotification extends notification{
    send (){
        console.log("email-notification")
    }
}
new emailNotification().send()

// second type =b 
// multilevel
class personn{
    info(){
        console.log("perosn-info")
    }
}
class employees extends personn{
    details(){
        conaole.log("hi i am employee")
    }
}
class manager extends employees{
    introduce(){
        conaole.log("hi i am employee")
    }
}
new manager().info()