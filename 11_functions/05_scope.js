let sum = 54; // Global Scope


// block scope { }
function calSum (a, b){ 
    let sum = a + b; //Function scope
    console.log(sum);
}

calSum(1, 2);

//lexical scope outer -> inner

function outerFunc(){
    let x = 5;
    let y = 6;
    function innerfunction(){
        console.log(x);
    }

    innerfunction();
}