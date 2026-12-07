console.log("Hello");
//let a = 5;
try{
    console.log(a);
    console.log("-----------Inside the try block----------");

}catch(e){
    console.log("-----------Inside the catch block----------");
    console.log("Variable not declared");
    console.log(e);
}finally{
    console.log("-----------Inside the finally block----------");

    console.log("Code executed");
}


console.log("-----------Another Example----------");
try {
    let arr = [1, 2, 3];
    console.log(arr[3].toString()); 
    console.log("-----------Inside the try block----------");
} catch (e) {
    console.log("-----------Inside the catch block----------");
    console.log(e);
} finally {
    console.log("-----------Inside the finally block----------");
    console.log('Code executed');
}