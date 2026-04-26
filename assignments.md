> Remember that `toFixed()` returns a **string**, not a number! If you need to perform more math on it, you might need to convert it back to a number.

# JavaScript Comparison & Logical Operators Assignments

---

## 📝 Assignment 1: Basic Comparisons

**Goal:** Practice using comparison operators.

1. Declare two variables: `let a = 8;` and `let b = "8";`.
2. Use `>` and `<` to compare `a` and `b`. Log the results.
3. Use `==` and `===` to compare `a` and `b`. Log and explain the difference.
4. Try comparing `10 >= 10` and `5 <= 4`. Log the results.

---

## 📝 Assignment 2: Logical AND (&&)

**Goal:** Understand how the AND operator works.

1. Write an expression using `&&` that evaluates to `true` (e.g., `5 > 3 && 7 === 7`). Log the result.
2. Write an expression using `&&` that evaluates to `false` (e.g., `6 > 3 && 8 === "8"`). Log the result.
3. Explain why the second expression is `false`.

---

## 📝 Assignment 3: Logical OR (||)

**Goal:** Practice using the OR operator.

1. Write an expression using `||` that evaluates to `true`.
2. Write an expression using `||` that evaluates to `false`.
3. Combine `&&` and `||` in one expression and log the result (e.g., `(12 > 8 && 10 <= 15) || (7 == "8" && 8 <= 9)`).

---

## 📝 Assignment 4: Not Equal (!=, !==)

**Goal:** Use not equal operators.

1. Compare `5 != "5"` and `5 !== "5"`. Log both results and explain the difference.
2. Try `7 != 8` and `7 !== 8`. Log the results.

---

## 📝 Assignment 5: Practice with isNaN and Type Coercion

**Goal:** Explore type coercion and the `isNaN` function.

1. Try `isNaN("a")` and log the result.
2. Try `isNaN("5")` and log the result.
3. Try `isNaN(5)` and log the result.
4. Try `2 == "2asd"` and log the result. Explain why it returns what it does.
