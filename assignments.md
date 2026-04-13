# JavaScript String Assignments

Welcome to your string manipulation assignments! These tasks refer to concepts covered in `script.js` and will help you master concatenation, template literals, indexing, and core string methods.

---

## 📝 Assignment 1: Concatenation vs. Template Literals
**Goal:** Practice combining strings using different techniques.

1. Declare two variables: `firstName` and `lastName`.
2. Assign them your actual first and last name.
3. Declare an `age` variable with your age.
4. Using the `+` concatenation operator, output a welcome message like: `"Welcome Kareem Gamal, Your age is 25"`.
5. Re-create the exact same sentence using Template Literals (backticks ``` ` ```) and interpolation (`${}`).

---

## 📝 Assignment 2: Indexing and Special Characters
**Goal:** Access specific characters and use escape sequences.

1. Declare a string: `let text = "JavaScript for Beginners";`.
2. Use bracket notation (`[]`) to print the very first character of the string.
3. Print the very last character of the string using the dynamically calculated `text.length - 1`.
4. Create a new string that uses escape characters to output text on two separate lines, with quotes around a specific word. For example:
   ```
   Lorem ipsum dolor sit amet
   "consectetur" adipisicing elit.
   ```
   *(Hint: Use `\n` for a new line and `\"` for quotation marks).*

---

## 📝 Assignment 3: String Extraction (slice & substring)
**Goal:** Understand how to extract portions of a string and the core differences between methods.

1. Declare: `let phrase = "Frontend Developer Journey";`.
2. Extract the word `"Developer"` using the `.slice()` method.
3. Extract the word `"Frontend"` using the `.substring()` method.
4. Now, attempt to extract `"Journey"` using negative indices (e.g., `-7`) in both `.slice()` and `.substring()`. 
5. Write a comment explaining why `slice()` successfully processes negative indexing while `substring()` does not.

---

## 📝 Assignment 4: Trimming and Changing Case
**Goal:** Clean up strings and standardize text formatting.

1. Declare a messy variable: `let noisyData = "    hElLo, wOrLd!    ";`.
2. Use a built-in method to remove the unnecessary spaces at the beginning and end of the string.
3. Convert the cleaned string entirely to lowercase.
4. Convert the cleaned string entirely to uppercase.
5. Challenge: Try chaining methods together so that you trim and uppercase the string in a single line of code! (e.g. `noisyData.method1().method2()`).

---

## 📝 Assignment 5: Search, Replace, and Immutability
**Goal:** Find/Replace content and demonstrate that primitive strings cannot be mutated in place.

1. Declare a string: `let statement = "I love Java. Java is very powerful.";`.
2. Check if the string contains the word `"Java"` using the `.includes()` method. Console log the boolean result.
3. Use `.replace()` to change the first occurrence of `"Java"` to `"JavaScript"`.
4. Use `.replaceAll()` to change **all** occurrences of `"Java"` to `"JavaScript"`.
5. **The Immutability Test:** In JavaScript, primitive strings are immutable. Prove this by trying to change the first character directly:
   `statement[0] = "U";`
   Then, `console.log(statement)`. Notice how the string remains unchanged!

---

> [!TIP]
> String methods do not change the original string itself; they return a *newly generated* modified string. If you want to keep the changes, you must assign the result to a new variable or back to the original one!
