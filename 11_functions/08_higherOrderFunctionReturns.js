function oddOrEvenFactory(request){
    if(request === "odd"){
        return function(n) {
            console.log(n%2 != 0);
        }
    }

    else if(request === "even"){  
        return function(n){
            console.log(n %2 == 0);
        }
       
    }else{
        console.log("Wrong req !");
    }
}

let request = "even";
let func = oddOrEvenFactory(request);

console.log(func);
func(3);