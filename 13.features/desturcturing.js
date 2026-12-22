// 1. Array Destructuring
let arr = ["Mahir", 19, "CSE"];

let [name, age, branch] = arr;

console.log(name);   // Mahir
console.log(age);    // 19
console.log(branch); // CSE

// // 2. Skip values
// let marks = [90, 85, 78, 92];

// let [first, , third] = marks;

// console.log(first); // 90
// console.log(third); // 78

// assignments

// let colors = ["Red", "Green", "Blue"];

// let {first, second, third} = colors;

// console.log(colors);

// // Create an array containing a product's name, price, and quantity. Use array destructuring to store these values in separate variables and print them.
let arrs = ["samsung", 6767, 67];
let [product, price, quantity] = arrs;

console.log(product);
console.log(price);
console.log(quantity);

// Given an array of five programming languages, use array destructuring to extract the first three languages into separate variables. Display them.
let arru=["python","javascript","c","c++","java"]
let{"first","second",}