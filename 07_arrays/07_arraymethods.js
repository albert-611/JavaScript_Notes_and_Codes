// ! arr.forEach()
let arr = [1, 2, 3, 4, 5, 6, 7];

// let print = function (el){
//     console.log(el);
// }

// arr.forEach(print);

arr.forEach(function(arrEle){
    console.log(arrEle);
})

let arr1 = [{
    name: "Albert",
    marks : 99
}, {
    name : "Smith",
    marks : 93
}, {
    name : "Shanto",
    marks : 98
}
];

arr1.forEach(student => {
    console.log(student);
    console.log(student.name);
    console.log(student.marks);
})

// ! arr.map()
// Creates a new array by changing every element of the original array.
let num = [1, 2, 3, 4];

let double = num.map((el) =>{
    return el * el;
});console.log(double);


let student = [{
    name: "Albert",
    marks : 99
}, {
    name : "Smith",
    marks : 93
}, {
    name : "Shanto",
    marks : 98
}
];


// ! map
// Purpose: Creates a new array containing only elements that satisfy a condition.
let gpa = student.map(el => {
    return el.marks / 10;
});console.log("Students GPA : " ,gpa);

// ! filter
// Purpose: Creates a new array containing only elements that satisfy a condition.
// Use filter() when you want to select specific elements.
let nums = [2, 4, 1, 5, 7, 9, 7, 4, 7, 9, 5];

let ans = nums.filter((el) => {
    return el % 2 !== 0;
});
console.log(ans);

// ! every
//(every elements must return true. otherwise it will be false)
let int = [1, 2, 3, 4];
console.log(int.every((el) => el%2 == 0));

let n1 = [10, 30, 50, 20, 40];

let ans1 = n1.every((el) => el % 10 === 0);
console.log(ans);

// ! some
//( I doest require that every elements must return true. If single element return True it will be true)
console.log(int.some((el) => el%2 == 0));

// ! reduce
//Purpose: Combines all array elements into a single value.
console.log(int.reduce((res, el) => res + el));

let result = int.reduce((max, el) => {
    if(el > max) return el;
    else return max;
});

console.log(result);

//! Default Parameters
function sum (a=8, b = 3){ // b = 3 is default // dont set singly first element as default
    return a + b;
}
console.log(sum(2,5)); // 7 ( a = 2, b = 5)
console.log(sum(2)); // 5 ( a = 2, (default)b = 3)
console.log(sum()); // 5 ((default) a = 8, (default)b = 3)

//! Spread
console.log(...nums);
function iterate(...nums) {
    console.log(...nums.map(num => num + 1));
}
iterate(...nums);

let arr2 = [1, 2, 3, 5,];
let obj2 = {...arr2};

console.log(obj2);
console.log(obj2[0]);

// ! rest
function sum (...args) {
    for(let i of args){
        console.log("You gave is : ", i);
    }
};

sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

function min(){
    // arguments is a collection, its not an array.that why we cant push or pop
    console.log(arguments.length);
    console.log(arguments);
}
min(1, 2, 3, 4, 5, 6);

function sum1(...args){
    return args.reduce((sum, el) => sum + el);
}
console.log(sum1(1, 2, 3, 4, 5));

function minimum(...args){
    return args.reduce((min, el) =>{
        if(min < el) return min;
        else return el;
    });
}
console.log(minimum(2, 4, 7, 4, -1, 34, -150, -146, -23));


//! Destructuring (array)

let names = ["albert", "smith", "Shanto", "Bala"];
let [winner, runnerup, secondRunnerup,...others] = names;
console.log(winner);
console.log(winner, secondRunnerup);
console.log(winner, secondRunnerup, secondRunnerup);
console.log(winner, secondRunnerup, secondRunnerup, others);

//! Destructuring (Objects)

const stu1 = {
    name : "Albert",
    age : 21,
    class : 13,
    subjects : ["DSA", "OOP", "Database", "System Design"],
    username : "albert-611",
    password : "12345",
    // city : "Savar"
};

let {username, password : secret, name : nm, city : location = "Kushtia"} = stu1;
// console.log(nm, secret, city);
console.log(nm, secret, location);