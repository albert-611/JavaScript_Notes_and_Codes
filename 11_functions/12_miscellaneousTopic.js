// ! Arrow Functions
const sum = (a, b) =>{
    console.log(a + b);
}
console.log(sum(4, 2)); // undefined

const cube = (n) =>{
    return n ** 3;
}
console.log(cube(3));

const power = (a, b) =>{
    return a ** b;
}
console.log(power(2, 4));

// ! Arrow Functions (implicit return)
const mul = (a, b, c) => a * b * c ; // dont add {}
console.log(mul(2, 3, 4));

// ! set timeout (in built) setTimeout(function, timeout)
console.log("Hi there");

setTimeout(() => {
    console.log("Albert.Programming");
}, 4000);
console.log("Albert Smith Bala");

// ! set Interval (in built) setTimeout(function, timeout)

let id1 = setInterval(() =>{
    console.log("Hello");
}, 2000);

setTimeout(()=> {
    clearInterval(id1); // used to stop setInterval;
},14000);


