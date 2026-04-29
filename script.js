/**================== Conditions ================== */
// If else condition
// let studentGrade = 49;

// if (studentGrade >= 80) {
//   console.log("Excellent");
// }

// if (studentGrade >= 50 && studentGrade < 60) {
//   console.log("Good");
// }

// if (studentGrade < 50) {
//   console.log("Bad");
// }

// Nested if

// let studentGrade = 45;

// if (studentGrade >= 80) {
//   console.log("Excellent");
// } else if (studentGrade >= 60 && studentGrade < 80) {
//   console.log("Very good");
// } else if (studentGrade >= 50 && studentGrade < 60) {
//   console.log("Good");
// } else {
//   console.log("Bad");
// }

// let password = "Kareem12345";

// if (password === "Kareem1234") {
//   console.log("تم تسجيل الدخول بنجاح");
// } else {
//   console.log("كلمة السر غير صحيحة");
// }

// let age = 29;

// let hasID = false;

// if (age <= 18 && hasID) {
//   console.log("مسموح لك بالدخول");
// } else {
//   console.log("غير مسموح");
// }

// console.log(8 % 2);
// console.log(9 % 2);

// console.log(21 % 2);
// console.log(22 % 2);

// let num = 22;

// if (num % 2 === 0) {
//     console.log("Even")
// }

// زوجي => Even
// فردي => Odd

// Switch Case

// let day = 6;

// switch (day) {
//   case 1:
//     console.log("Saturday");
//     break;
//   case 2:
//     console.log("Sunday");
//     break;
//   case 3:
//     console.log("Monday");
//     break;
//   default:
//     console.log("Invalid number");
// }

// let num1 = 32;

// let num2 = 8;

// let operator = "$";

// switch (operator) {
//   case "+":
//     console.log(num1 + num2);
//     break;
//   case "-":
//     console.log(num1 - num2);
//     break;
//   case "*":
//     console.log(num1 * num2);
//     break;
//   case "/":
//     console.log(num1 / num2);
//     break;
//   default:
//     console.log("Invalid operator");
// }

// A => Excellent B => Very good C => Good D => Pass F => Fail

// For copy => alt + shift + Arrow up / Arrow down

let grade = "T";

switch (grade) {
  case "A":
    console.log("Excellent");
    break;
  case "B":
    console.log("Very good");
    break;
  case "C":
    console.log("Good");
    break;
  case "D":
    console.log("Pass");
    break;
  case "F":
    console.log("Fail");
    break;
  default:
    console.log("Invalid grade");
}
