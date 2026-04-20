/**================== Number ================== */
// let num = 5; // Integer
// let otherNum = 5.5; // Float
// let negativeNum = -5;

// console.log(num, otherNum, negativeNum);
// console.log(typeof num);

// Mathematical Operations
// () => * / => + -
// console.log((5 + 1) * 8);
// console.log(5 + 1 * 8);

// Power
// console.log(8 ** 2);
// console.log(7 ** 3);
// console.log(2 ** 8);

// Remainder
// console.log(9 / 2);
// console.log(9 % 2);
// // 9 / 2 => Float => 9 - 1 => 8
// // 8 / 2 => 4 => integer

// console.log(17 % 3);
// 17 / 3 => Float => 17 - 1 => 16
// 16 / 3 => Float => 16 - 1 => 15
// 15 / 3 => Integer

// console.log(31 % 4);
// 31 / 4 => 31 - 1 = 30
// 30 / 4 => 30 - 1 = 29
// 29 / 4 => 29 - 1 = 28
// 28 / 4 => Integer

// Type Casting
// let num1 = 4;

// let num2 = "4";

// console.log(num1 + num2);

// console.log(typeof (num1 + num2));

// console.log("===================");

// Plus
// console.log(num1 + +num2);

// console.log(typeof (num1 + +num2));

// console.log("===================");

// Number Object
// console.log(num1 + Number(num2));

// console.log(typeof (num1 + Number(num2)));

// let num3 = 6;

// console.log(typeof num2);
// console.log(typeof Number(num2));

// console.log(String(num3));

// console.log(typeof String(num3));

// let username = "6Kareem6";

// let num2 = "4434343";

// console.log(+username);
// console.log(Number(username));
// console.log(Number(num2));

// NaN => Not a Number

// Number Methods

// let num = "123hghghg";

// console.log(Number(num));

// console.log(Number.parseInt(num));

// let num2 = "hghghgh1212121hghghghgh";

// let num3 = "Kareem123";

// console.log(Number.parseInt(num)); // 123

// console.log(Number.parseInt(num2)); // NaN

// console.log(Number.parseInt(num3)); // NaN

// let num = "123.5Kareem";

// console.log(Number.parseInt(num)); // => Integer
// console.log(Number.parseFloat(num)); // => Float

// let username = "Kareem";

// let num = 123;

// isNaN => is not a number
// if it is not a number ,return true, otherwise return false

// console.log(Number.isNaN(username)); // true => need a number
// console.log(isNaN(username)); // true => need any thing
// console.log(Number.isNaN(num)); // false

// let numFloat = 1.05;

// let num = 5;

// console.log(Number.isInteger(numFloat)); // False

// console.log(Number.isInteger(num)); // True

// is => true / false => Check

// console.log(String(12));

// console.log(typeof String(12));

// console.log(num.toString())

// Methods inside Number Object

// Methods inside the number
// let num = 12.43123;

// console.log(num.toFixed(2));

// let num2 = 5.16;

// console.log(num2.toFixed(1)); // 5.6

// let num3 = 5.53;

// console.log(num3.toFixed(1)); // 5.5

// let num4 = 535.126578

// console.log(num4.toFixed(2));

// 535.12 - 535.13

// 0 1 2 3 4 => As is

// 5 6 7 8 9 => + 1

// let price = 2576324;

// console.log(price.toLocaleString());

// Methods inside Math object

// let num = 1.7;

// console.log(Math.ceil(num));

// let num2 = 35.5674545;

// console.log(Math.ceil(num2));

// let num = 1.7;

// console.log(Math.floor(num));

// let num2 = 35.5674545;

// console.log(Math.floor(num2));

// Ceil => سطح

// Floor => أرض

// let num = 1.6;

// console.log(Math.round(num));

// let num2 = 35.5517;

// // 35.5 => 5 > 4 =>

// console.log(Math.round(num2));

// ceil - floor - round

// console.log(Number.MAX_SAFE_INTEGER);

// console.log(Number.MIN_SAFE_INTEGER);

// console.log(Math.random());
