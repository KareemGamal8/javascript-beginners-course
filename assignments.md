# JavaScript Basics Assignments

Welcome to your first set of JavaScript assignments! These tasks are designed to help you practice the concepts of variable declaration, naming conventions, and the differences between `var`, `let`, and `const` covered in `script.js`.

---

## 📝 Assignment 1: Variable Declaration & Re-assignment
**Goal:** Practice the core mechanics of `var`, `let`, and `const`.

1. Declare a variable named `score` using `var` and set it to `10`.
2. Declare a variable named `userName` using `let` and set it to `"Ahmed"`.
3. Declare a variable named `PI` using `const` and set it to `3.14`.
4. Try to update `score` to `20` and `userName` to `"Kareem"`.
5. Try to update `PI` to `3.15`.
6. **Task:** Use `console.log()` to see the results. What happens when you try to change `PI`? Write a comment in your code explaining why.

---

## 📝 Assignment 2: Naming Conventions & Debugging
**Goal:** Master the rules of naming variables in JavaScript.

Below is a list of variable declarations that contain errors. Some are valid, and some are not.
1. `let 1stPlace = "Winner";`
2. `let _user_name = "Kareem";`
3. `let user-name = "Ahmed";`
4. `let $price = 100;`
5. `let var = 5;`

**Task:** Create a new script, identify the invalid ones, and fix them so the code runs without errors. Use camelCase for your final versions.

---

## 📝 Assignment 3: The Hoisting Challenge
**Goal:** Understand the "creation phase" and why order matters.

1. Create a variable using `var` *after* a `console.log()` that tries to print it.
2. Create a variable using `let` *after* a `console.log()` that tries to print it.
3. Observe the console for both.
4. **Task:** Explain in your own words the difference between the `undefined` result and the `ReferenceError`.

---

## 📝 Assignment 4: Shopping Cart (Math & Strings)
**Goal:** Use variables for basic logic and concatenation.

1. Declare a constant for a store name: `STORE_NAME = "TechHub"`.
2. Declare variables using `let` for:
   - `productPrice`: 250
   - `quantity`: 2
   - `discount`: 50
3. Calculate the `finalTotal` (Price * Quantity - Discount).
4. **Task:** Print a professional message to the console that says:
   *"Welcome to TechHub! Your total for 2 items is 450."*
   *(Ensure you use the variables you created to build this string).*

---

## 📝 Assignment 5: The "Difference Table" Implementation
**Goal:** Solidify your theoretical knowledge by writing code that proves it.

**Task:** Write three small blocks of code in your script that demonstrate:
1. Why `var` allows re-declaration but `let` does not.
2. Why `const` must be initialized (assigned a value immediately) whereas `let` can be declared and then assigned later.
3. Why `const` values cannot be changed after assignment.

---

> [!TIP]
> Always check your browser's console (F12) or your terminal output to debug errors. Errors are your best friend in learning!
