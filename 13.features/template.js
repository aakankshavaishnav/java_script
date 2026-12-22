// Template Literals (Backticks `)=> provides a way to write string
let name="coco"
let city="surat"
console.log(`the student is from ${city}`)

// ==============
let m1=89
let m2=90
console.log(`the  total marks is ${m1+m2}`)

// =========
console.log("hii guys,\ngood afternoon")

// ===============
// let heading =`<h2> hello <em>folks<em> </h2>`
// document.body.innerHTML=heading

// ==============


let marks=95
if(marks>35){
    console.log(`the students is passed`)
}else{
    console.log("fail")
}

// another way
let isAdmin=false
console.log(`the admin panel is ${isAdmin ? "found" : "not found"}`)

// 

let colors=["golden","pink","blue","black"]
console.log(`the color available is ${colors.join(",")}& ${colors[3]}`)