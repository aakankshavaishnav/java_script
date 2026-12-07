// create 1 type erroe hamdle it with using try catche
try{
    let value =null;
console.log(value.name)
}catch(error){
    console.log("wrong")
}
// Write a try...catch that tries to call a method on null and prints the error message.
// let value = null;

// try {
//     value.toString();
// }
// catch (error) {
//     console.log(error.message);
// }
try{
let student=
console.log(student.toUpperCase()) 
}catch(eror){
    console.log("spell the name ")
}


try{
    let num=null
    num.splice(1,2,3)
    console.log
}catch(erroe){
    console.log("hell")
}


try{
    let num=null;
}catch(error){
    console.log("heaven")
}finally{
    console.log("hell-heaven")
}

// try{
//     console.log(x)
//     console.log("inside")
// }catch(error){
//     console.log("fff")
// }finally {
//     console.log("www")
// }


function greet(){
    try{
    console.log(x)
    return("inside")
}catch(error){
    return("fff")
}finally {
    return("ffff")
}
}
console.log(greet())

// try{
    
//     try{
//     let num=null
//     num.splice(1,2,3)
//     console.log
// }catch(erroe){
//     console.log("hell")
// }
// }
// console.log(50/0)

// try{
//     let a=30
//     b=30
//     if (b==a)
//         throw(error)
// }else {
//     console.log(a/b)
// }catch (error)

// console.log(start)
console.log("start")
try {
    const a = 19;
    const b = 27;
    if (b === 0) {
        throw { code: 787, msg: "Cannot divide by zero" };
    }
    console.log(a / b);
} catch (err) {
    console.log(err.code, err.msg);
}
console.log("end")


let a= "10"
let b ="20"
try {
    if (typeof a!="number" || typeof b!="number"){
        throw {code:454}
    }
} catch (error) {
    console.log(error.code);
}finally{
    console.log("hell")
}
console.log("end")


// ========================
try{
    console.log(username);
}catch(err){
    console.log(err.msg)
    throw err
}

// ++++++++++++++++++++++

