//!Qs3. Write a JavaScript function that returns array elements larger than a number
function showMax(num) {
    let array = [1, 2, 4, 2, 5, 6 ,8, 4, 7 ,3];
    let i = 1;
    for(let arr of array){
        if(arr > num){
            console.log(i , "th Iteration: ", arr);
        }
        i++;
    }
}showMax(3);

// ! Qs2. Write a JavaScript function to extract unique characters from a string.
// Example: str = “abcdabcdefgggh”
// ans = “abcdefgh”

function removeDuplicate (str){
    let ans = "";
    for(let i = 0 ; i <  str.length; i++){

    let currChar = str[i];  
    if(ans.indexOf(currChar) == -1){
        ans+=currChar;
    }
    }
    console.log(ans);
}removeDuplicate("“abcdabcdefgggh”");

// ! Qs3. Write a JavaScript function that accepts a list of country names as input and
// returns the longest country name as output.
// Example : country = ["Australia", "Germany", "United States of America"]
// output : "United States of America"


let longindex = function findLongString(arr){

    let idxL = 0;
    for(let i = 0; i < arr.length; i++){
        let lenth = arr[i].length;

        if(arr[idxL].length < lenth){
            idxL = i;
        }
    }

    return arr[idxL]; 
}
let arr = ["Australia", "Germany", "United States of America"];
console.log(longindex(arr));


// ?  practice Question Part-2

// ! Qs1. Write an arrow function named arrayAverage that accepts an array of numbers
// ! and returns the average of those numbers.

let nums = [1, 2, 6, 3 , 7, 8 ,3 ];

const avg = (nums) => {
    let total = 0;
    for(num of nums){
        total += num;
    }

    let length = nums.length;

    return Number((total / length).toFixed(2));
};

console.log(avg(nums));

// ! Qs2. Write an arrow function named isEven() that takes a single argument a, validates the input using try...catch, and determines whether the number is even or odd.

let isEven = (a) => {
    try {
        if(typeof (a) != "number" || Number.isNaN(a)){
            throw new TypeError("Input must be valid number");
        }
        if(!Number.isInteger(a)){
            throw new RangeError("Input must be an Integer");
        }

        if(a % 2 == 0) return "Even";
        else return "Odd";
    }

    catch (error) {
        console.log("-------------\n",a,"\n-------------");
        console.error(`${error.name} : ${error.message}`);
        return null;
    }
};

console.log(isEven(4));       
console.log(isEven(7));       
console.log(isEven("hello"));
console.log(isEven(6.5));


// ! Qs 3

const object = {
    message : "Hello World!",

    logMessage (){
        console.log(this.message);
    }
};

let id1  = setInterval(() => object.logMessage(), 2000);

setTimeout(() => {
    clearInterval(id1);
},6000);







