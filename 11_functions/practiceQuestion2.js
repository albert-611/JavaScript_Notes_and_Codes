//! Q1:  Square and sum the array elements using the arrow function and then find the
//! average of the array.
const calculate =  (...args) => {
    
let square = args.map((el) => el * el); // map runs the callback for each element
console.log("Square of each Element : ", square);

let sum = square.reduce((res, el) => res + el);
console.log("Sum: ", sum);

let avg = sum/args.length;
console.log("Average : ", Number(avg.toFixed(2)));

}

calculate(1, 2, 3, 4, 5, 7);

// ! Q2: Create a new array using the map function whose each element is equal to the
// !original element plus 5

let oraginal = [1, 2, 3, 4, 5, 6];

let plus5 = oraginal.map((el) => el + 5);
console.log("Original: ",oraginal);
console.log("Plus five: ", plus5);


// !Qs3. Create a new array whose elements are in uppercase of words present in the
// !original array.

let lowercase = ['a', 'b', 'c', 'd', 'e']
let uppcase = lowercase.map((el) => el.toUpperCase());
console.log(uppcase);

// !Q4. Write a function called doubleAndReturnArgs which accepts an array and a
// !variable number of arguments. The function should return a new array with the original
// !array values and all of the additional arguments doubled

const doubleAndReturnArgs = (arr, ...args) => [
    ...arr,...args.map((el) => el * 2)
];

console.log(doubleAndReturnArgs([1, 2, 3], 4, 4));
console.log(doubleAndReturnArgs([2], 4, 4));

// !Qs5. Write a function called mergeObjects that accepts two objects and returns a new
// !object which contains all the keys and values of the first object and second object.

const mergeObject = (obj1, obj2) => ({...obj1, ...obj2});
console.log(mergeObject({a: 1, b: 2}, {c: 3, d: 4}));