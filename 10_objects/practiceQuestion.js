// Easy  
 
// ! Category 1: Object Creation & Properties
// Q1. Create an object named student with the following properties:
// - name: "Albert"
// - age: 21
// - department: "SWE"
// - university: "Daffodil International University"
// Print all the properties.
const Student = {
    name : "Albert",
    age : 22,
    department : "SWE",
    university : "DIU"
}

console.log(Student);

// Q2. Create an object named car with brand, model, and year properties. Print the car's brand and model separately.
const car = {
    brand : "Toyota",
    model : "MK-04", 
    year : 1993
}
console.log(car.brand, " ", car.model);

// Q3. Create an object named product with name, price, and quantity. Calculate and print the total price.
const product = {
    name : "t-shirt",
    price : 1500,
    quantity: 4
}
console.log("total Price : ", product.price * product.quantity);


// ! Category 2: Accessing Object Properties
// Q1. Create an object named person. Access its name using dot notation and age using bracket notation.
const person = {
    name : "Albert",
    age : 21
} 

console.log(person.name , " ", person["age"]);
// Q2. Given the following object:
const user = {
    name: "John",
    age: 25,
    city: "Dhaka"
};
// Print all three properties individually.

console.log(user.name, " ", user.age, " ",user.city);
// Q3. Create an object containing your favorite movie, actor, and release year. Access the release year using Dynamic Property Access using Bracket Notation.
const movie = {
    movieName : "Spider Man",
    actor : "Tom Holland",
    year : 2026
}

let mN = "movieName";
let act = "actor";
let yr = "year";

console.log(movie[mN],movie[act],movie[yr]);


