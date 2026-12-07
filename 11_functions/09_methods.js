
// ! A function is a standalone block of code, whereas a method is a function that belongs to an object or a class.

// const calculator = {

//     num:  55,
//     addition : function ( a, b){
//         return a + b;
//     },

//     subtraction : function ( a, b){
//         return a - b;
//     },

//     multiplication : function ( a, b){
//         return a * b;
//     },
// };


// * ShortHand

const calculator = {

    num:  55,
    addition( a, b){
        return a + b;
    },

    subtraction( a, b){
        return a - b;
    },

    multiplication( a, b){
        return a * b;
    },
};


console.log(calculator.num);
console.log(calculator.addition(1,2));
console.log(calculator.subtraction(5,5));
console.log(calculator.multiplication(10,15));

