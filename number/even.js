function checkNumber(num) {
    if(num % 2 === 0){
        console.log("Even");

    }else{
        console.log("Old");
    }
}

checkNumber(8);  // "Even"
checkNumber(7);  // "Odd"
checkNumber(12); // "Even"
checkNumber(15); // "Odd"