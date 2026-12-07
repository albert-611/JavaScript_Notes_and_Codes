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






