// // let storedPassword=1234;
// // let enteredPassword="1234";
// // // let res=storedPassword===enteredPassword
// // console.log(res)
// // let storePin=23223;
// // let enterPin=23223;
// // let result=(storePin==enterPin);
// // console.log( "the eneterd pin is",result)

// //question=2

// //verify that a saved theme prefrence (e.g "drak" )matches the current slelection
// // let savedTheme="dark";
// // let currentTheme="dark";
// // let selection=savedTheme==currentTheme
// // console.log("current selection match saved selection",selection) 


// //question=3 if saved language is not equal to browser laanguage!!
// // let savedLanguage=22;
// // let BrowserLanguage=12;
// // let currentCode =savedLanguage!=BrowserLanguage
// // console.log(currentCode)
 
// // question=4 

// // let heightOfram=132;
// // let requirnmentHeight=180;
// // let isEligible=(heightOfram>requirnmentHeight)
// // console.assertlog(isEligible)

// // quesstion=5
// // let roomTempreture=25;
// // let comfortableTempreture=26;
// // let isComfortable=roomTempreture>comfortableTempreture
// // console.log(isComfortable)

// // question-6
// // let arrivingTime="2.30";
// // let expectedTime="3.0"
// // let isArriving=arrivingTime<expectedTime;
// // console.log(isArriving)
// // question=7
// // let workingHour=10;
// // let requiredHour=8;
// // let isMachted=(workingHour>=requiredHour)
// // console.log(isMachted)
// // question=8

// // let fileSize=20;
// // let maximumAllowed=20;
// // let uploeadLimit=(fileSize<=maximumAllowed)
// // console.log(uploeadLimit)
// // question=9

// // console.log(Number(true))


// console.log(10 / 0, -10 / 0, 0 / 0);
//  console.log(0 && 5, 10 && 20, 0 || 5);
//   let x = 5; let y = x++; console.log(x, y);
//  console.log(![], !0);
// console.log("10" > "2", "10" > 2);
// console.log(2**-1,(-2)**2);
// console.log(null==undefined)
// console.log(NaN==NaN,NaN!==NaN)
// console.log(0 && 5, 10 && 20, 0 || 5);
// console.log(![], !0);
//  let marks = 78;
// if (marks >= 90) console.log("Grade A"); 
// else if (marks >= 75) console.log("Grade B");
// else if (marks >= 50) console.log("Grade C"); else console.log("Grade F");
//  let d = 1; 
//  switch (d) {
//      case 1: console.log("A"); 
//  case 2: console.log("B");
// break; case 3: console.log("C"); }

// console.log(typeof (5 / "a"), 5 / "a" === 5 / "a");
// let a = 5; let b = a++ + ++a; console.log(a, b);
// let r=5 ;b=r++;console.log(r,b)
// console.log(true + true + "1");
// console.log(!!"0", !!"", !!NaN, !![]);
// console.log(!!"0", !!"", !!NaN, !![]);
//  console.log(null || undefined && "x");


// const sales= [
//   { category: "Electronics", amount: 5000 },
//   { category: "Fashion", amount: 2000 },
//   { category: "Electronics", amount: 3000 },
//   { category: "Fashion", amount: 4000 },
//   { category: "Food", amount: 1000 }
// ];

// const result = sales.reduce((acc, { category, amount }) => {
//   acc[category] = (acc[category] || 0) + amount;
//   return acc;
// }, {});

// console.log(result);
// { Electronics: 8000, Fashion: 6000, Food: 1000 }

const sales = [
    { category: "Electronics", amount: 5000 },
    { category: "Fashion", amount: 2000 },
    { category: "Electronics", amount: 3000 },
    { category: "Fashion", amount: 4000 },
    { category: "Food", amount: 1000 }
];

const totalCategory = sales.reduce((acc, { category, amount }) => {
    acc[category] = (acc[category] ?? 0) + amount;
    return acc;
}, {});

console.log(totalCategory); 


// ===========
const employees = [
    { name: "Amit", department: "IT" },
    { name: "Rahul", department: "HR" },
    { name: "Priya", department: "IT" },
    { name: "Neha", department: "Sales" },
    { name: "Raj", department: "HR" },
    { name: "Karan", department: "IT" },
]

const departmentCounts = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + 1;
    return acc;
}, {});

console.log(departmentCounts);