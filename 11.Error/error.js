// // 1. ReferenceError (variable or function does not exist)

// console.log(b);                 // b is not defined
// sayHello();                     // sayHello is not defined
// // 2. TypeError (wrong data type or invalid action)

// let user = null;
// console.log(user.name);         // Cannot read property of null

// let nums = 10;
// nums();                          // nums is not a function
// // 3. RangeError (number is out of allowed range)

// let num = 1;
// console.log(num.toFixed(200));  // Too many digits

// function recurse() {
//   recurse();                    // Infinite recursion
// }
// recurse();                      // Maximum call stack size exceeded
// // Logical Error
// // A Logical Error happens when the code runs without any error message, but gives the wrong result because of a mistake in logic.

// // Examples:

// // Example 1: Wrong average calculation
// let a = 10;
// let b = 20;
// let average = a + b / 2;        // Gives 20 (wrong)
// // Correct: (a + b) / 2 → 15

// // Example 2: Wrong loop condition
// let marks = [80, 90, 70];
// let total = 0;
// for (let i = 1; i <= marks.length; i++) {  // Starts from 1 → skips first item
//   total += marks[i];
// }
// console.log(total);             // Wrong total


// if base case is not define it cause range error


// let numd=5
// console.log(numd.toFixed(4))  // RangeError: toFixed() digits argument must be between 0 and 100

// let a=10;
// b=30
// avg=(a+b)/2
// console.log(avg)

// // EXAMPLE2

// for (let i=0;i<=10;i++){
//     console.log(i)
// }

// let num = 10.567;

// console.log(num.toFixed(98));

// let x = 10;

// if (x > 5 {
//     console.log("Greater");
// }

let num = 10;

num.toUpperCase();
// console.log(k)

// console.log(myName);

let student = null;

console.log(student.name);