// const sayHi = (name) => {
//     console.log("hi+", name);
// };
// const sum =(a,b,c)=>{
//     console.log(a+b+c)
// }
// sum(10,20,30)

// // ============
// const findAvg=(a,b,c)=>{
//     let sum=a+b+c
//     let avg=sum/3
//     return sum
// }

// // function myData(){
// //     return {name:"coco",age:18}
// // }

// const myData=() =>({name:"coco",age:18})
// console.log(myData())

// const greet=(name="lilly")=>console.log("hello",name)
// greet()

// const arr =[1,2,3,4]
// arr.forEach((num) => {
//     console.log(num**2)
// })

// const students=[
//     {name:"coco",age:18,marks:89},
//     {name:"coco",age:18,marks:89},
//     {name:"coco",age:18,marks:89}
// ]


// // map
// const nums =[1,2,3,4]
// let cubes = nums.map(num => num**3);
// console.log(nums)
// // nums.map((num) => {
// //     console.log(num)
// // })


// let num=[1,2,3,4];
// let odds = num.filter((num) => {
//     return num % 2 === 1;
// });

// // 
// let even = num.filter((n) => n % 2 === 0);
// console.log(odds,even)

// // =-=-=-=-=-=
// let odd =nums.filter(ele => ele%2 !=0);
// console.log(ele)
// // 


// let arrs=[22,33,44,55,];
// let total=arrs.reduce((acc,curr) => {
//     return acc+curr
// },0)
// console.log(total)

// // another way
// let ar =[1,2,3,4]
// let max =arrs.reduce((acc,curr)=>{
//     acc>curr? acc: curr;
// },ar[0])
// console.log(max)

// =============
const data={
    students:[
        {name:"coc",age:67},
        {name:"coo",age:78},
        {name:"coco",age:35}
    ]
}
let totalMarks=data.students.reduce((acc,curr)=> {
    return acc+curr.age
},0)
console.log(totalMarks)

// ================
let studentName ="ayushman"  // reduce() doesnt work on string
let arr = studentName.split("")
// console.log(arr)
let count = arr.reduce((acc,curr)=>{
  if (acc[curr]==undefined){
    acc[curr]=1;
  }else{
    acc[curr]++
  }
  return acc
},{})
console.log(count)

// =============
let cart = {
  products:[
    {name:"iphone",price:55000,category:"electronics"},
    {name:"h&M",price:55000,category:"cloth"},
    {name:"Samsung tv",price:55000,category:"electronics"}
  ]
}
let ans = cart.products.reduce((acc,curr)=>{
  if(!acc[curr.category]){
    acc[curr.category]=[]
  }
  acc[curr.category].push(curr.name);
  return acc
},{})
console.log(ans)

for(let key in ans){
  console.log(key+":",ans[key].join(","))
}



// ==============
let profile={
  username:"sanket123",
  password:"$2ewfrts",
  isSignup:true
}
const{password,isSignup,}