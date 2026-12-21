// q1
class products{
    constructor(name,price){
        this.name=name
        this.price=price
    }
    Details(quality,rating,batteryLife){
        quality=this.quality
        rating=this.rating
        batteryLife=this.batteryLife
    }
    displayDetails(){
        console.log(`this is the details of products ${this.price},${this.name}`)
    }
}
let s1= new products("earbuds",7888)
// console.log(s1.name)
s1.displayDetails()
// s1.Details("good")

// ques 2

class bankAccount{
    constructor(accountHolder,balance){
        this.accountHolder=accountHolder
        this.balance=balance
    }
    deposite(amount ){
        this.balance += amount
        // console.log(`total amount is ${this.balance}`)
    }
    withdraw(amount){
        if (this.balance >0 && amount<= this.balance){
            this.balance -=amount
        }else{
            console.log("insufficeint")
        }
    }
    checkBalance(amount){
            return this.balance
    }        
}
let s3= new bankAccount("rish",50000)
console.log(s3.balance, s3.accountHolder)
s3.deposite(500)
console.log(s3.balance)

// /ques-3
class vehicles {
    constructor(name,brand){
        this.name=name
        this.brand=brand
    }
    brand(vehiles){
        console.log(`this is brand name : ${this.name}`)

    }
    model(){
        console.log(`this is model: ${this.brand }`)
    }
}

class child extends vehicles{
    constructor(name,age ,marks){
        super(name,age,marks)
        this.name=name
        this.age=age
        this.marks=marks
    }
    drive(){
        console.log("driver is driving car")
    }
}

let veh= new vehicles("car", "thar",98)
// console.log(veh.name,veh.brand,veh.marks)
veh.drive()

// 