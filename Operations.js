console.log(1+"2")
console.log("2"+1)


console.log("3"+true)
console.log("3"+false)

console.log("3"+null)
console.log("3"+undefined)

// changing the order of the operands

console.log(true+"3")
console.log(false+"3")

console.log(null+"3")
console.log(undefined+"3")

// some tricky operations
console.log(1+2+"3")   //here it will solve 1+2 first (result is 3) then concatenate the result with the "3"
console.log("3"+1+2)   // here it will convert 1 to string and then 2 to string and then concatenate them
console.log("3"+3**2)  // here it will solve 3**2 first (result is 9) then concatenate the result with the "3"

// just checking some outputs
console.log(true + true)
console.log(false + false)
console.log(null + null)
console.log(undefined + undefined)


let count=100
count++;
console.log(count)


// comparing the values of different types
console.log(false>=null)

