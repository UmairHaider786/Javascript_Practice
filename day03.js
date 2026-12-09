// string.includes() method for strings
// the method returns a boolean value indicating whether a given substrting in the paranthesis is part of the larger string on which this method is applied.

let str = "Hello World"

//this method can be appplied directly on the string or we can store the larger string in a variable and then apply it to the variable
// this method is also case senstive as of indexOf() method
console.log("Hello World".includes("Hello")) // true
console.log("Hello World".includes("hello")) // false
console.log(str.includes("Hello")) // true
console.log(str.includes("hello")) // false

// string.includes(searchValue,searchStartIndex) method for strings

console.log("MY name is Umair Haider. umairhaiderlhr@gmail.com is email.".includes("MY",2))

//string.slice() method for strings
// this method extracts a section of a string and returns it as a new string without modifying the original string. It takes two parameters, the start index and the end index (optional). If the end index is not provided, it will slice till the end of the string.

// the start index is inclusive and the end index is exclusive. If the start index is negative, it will be treated as str.length + startIndex. If the end index is negative, it will be treated as str.length + endIndex.
console.log("Hello World".slice(0, 5)) // "Hello"
console.log("Hello World".slice(6)) // "World"
console.log("Hello World".slice(-5)) // "World"

// i also studied abou {stack and heap memory} work in javascript and how primitive data types are stored in stack memory and non-primitive data types are stored in heap memory. I also learned about the difference between primitive and non-primitive data types and how they are passed by value and reference respectively.

let variable1 = 10; // primitive data type
let variable2 = variable1;  // variable2 is a copy of variable1, both are stored in stack memory
variable2 = 20;
console.log(variable1); // 10
console.log(variable2); // 20

const array1 = [1, 2, 3]; // non-primitive data type
let array2 = array1;  
// array2 is a reference to array1, both are stored in heap memory
array2.push(4);
console.log(array1); // [1, 2, 3, 4]
console.log(array2); // [1, 2, 3, 4]
