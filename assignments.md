# JavaScript Number Assignments
---

## 📝 Assignment 1: Basic Operations & Power
**Goal:** Practice fundamental math and the exponentiation operator.

1. Declare two variables: `base = 10` and `height = 5`.
2. Calculate the area of a triangle (`0.5 * base * height`) and log it.
3. Calculate 2 to the power of 8 (2^8) using the exponentiation operator (`**`) and log the result.
4. Calculate the result of `(5 + 3) * 2` and log it. Compare it with `5 + 3 * 2`. Explain the difference.

---

## 📝 Assignment 2: Remainder & Logic
**Goal:** Use the remainder operator (`%`) to solve simple problems.

1. Declare a variable `num = 17`.
2. Calculate the remainder of `num` divided by `3` and log it.
3. How can you use the `%` operator to check if a number is **Even** or **Odd**? Write a small code snippet to check if `10` and `7` are even or odd.
4. Predict the result of `10 % 2` and `10 % 3` before running the code.

---

## 📝 Assignment 3: Type Casting & Conversion
**Goal:** Convert between strings and numbers effectively.

1. Declare `let price = "100"`.
2. Convert `price` to a number using three different ways:
   - The unary plus (`+`) operator.
   - The `Number()` function.
   - `Number.parseInt()`.
3. Declare `let decimal = "12.55Kareem"`. Use `Number.parseFloat()` to extract only the number part.
4. Convert a number `let age = 25` back to a string using two different methods (`String()` and `.toString()`).

---

## 📝 Assignment 4: Precision & Checks
**Goal:** Control decimal places and validate number types.

1. Declare `let pi = 3.1415926535`.
2. Format `pi` to show only **2 decimal places** using `.toFixed()`. Log the result.
3. Use `Number.isInteger()` to check if `4` and `4.5` are integers.
4. Use `Number.isNaN()` to check if `Number("Kareem")` results in `NaN`.

---

## 📝 Assignment 5: The Math Object
**Goal:** Work with rounding and random numbers.

1. Declare `let rating = 4.7`.
2. Use `Math.floor()`, `Math.ceil()`, and `Math.round()` on `rating` and log each result.
3. Generate a random decimal between `0` and `1` using `Math.random()`.
4. **Challenge:** Generate a random **integer** between `1` and `10`. (Hint: Combine `Math.random()` with `Math.floor()`).

---

> [!TIP]
> Remember that `toFixed()` returns a **string**, not a number! If you need to perform more math on it, you might need to convert it back to a number.
