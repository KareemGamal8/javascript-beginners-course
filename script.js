/**================== Comparison & logical Operators &  ================== */
// Comparison Operations
// > < == === >= <=

// console.log(5 > 4);  Greater than

// console.log(4 > 5);

// let num1 = 10;

// let num2 = 5;

// console.log(num1 < num2); Less than

// console.log(num2 < num1);

// let num1 = 10;

// let num2 = "5"; // => Number
// Auto type casting
// console.log(num1 > num2);

// console.log(4 == "4"); // Double equal => By value => Type casting
// console.log(4 === "4"); // Triple equal => By value & type

// console.log(2 == "2asd");

// console.log(2 == 3);

// console.log(7 >= 7); // Greater than or equal
// console.log(5 <= 5); // Less than than or equal
// console.log(7 <= 6);

// Logical Operators
// && || !

// console.log(5 > 6 && 7 >= 7); // && => And
// // false - true
// console.log(6 > 3 && 10 <= 15 && 8 === "8");
// 6 > 3 => true
// 10 <= 15 => true
// 8 === "8" => false

// && => ||

// console.log(5 > 6 || 7 >= 7); // Or
// console.log((12 > 8 && 10 <= 15) || (7 == "8" && 8 <= 9));
// 12 > 8 => true
// 10 <= 15 => true
// 7 == "8" => false
// (12 > 8 && 10 <= 15) => true
// (7 == "8" && 8 <= 9)
// console.log(12 > 8 || (10 <= 15 && 7 == "8") || 8 <= 9);
// 12 > 8 => true
// (10 <= 15 => true && 7 == "8" => false) => false
// true
// true || false || true

// console.log(12 > 8 || (10 <= 15 && 7 == "8" && 8 <= 9));
// 12 > 8 => true
// (10 <= 15 => true && 7 == "8" => false && 8 <= 9 => true)
// (true && false && true) => false
// true || false

// ! => Not
// console.log(5 != 5); // => Not equal By value
// console.log(5 !== "5"); // => Not equal By value & type
// console.log(5 !== "5");
// console.log(!isNaN("a"));
