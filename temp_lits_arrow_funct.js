// TODO: Create a multiline string using template literals
let message = `Welcome to Life Choices Academy! We are busy with JavaScript. Today we are learning about template literals and arrow functions.`

console.log(message)

// TODO: Create a function that uses template literals for HTML generation
function generateHTML(name, age) {
  let HTML = `<div>
    <h2>${name}</h2>
    <p>Age: ${age}</p>
  </div>`

  return HTML
}

console.log(generateHTML("Shinique", 21))

// TODO: Convert regular functions to arrow functions
const add = (a, b) =>
  a + b

console.log(add(10, 5))

const multiply = (a, b) =>
  a * b

console.log(multiply(10,5))

// TODO: Use arrow functions with array methods
let numbers = [1, 2, 3, 4, 5]

let doubled = numbers.map(number => number * 2)

console.log(doubled)