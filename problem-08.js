// Problem: একটি Array থেকে সব বিজোড় সংখ্যার যোগফল বের করো।
function sumOddNumbers(numbers){
   let sum = 0;
  
   for (const num of numbers){
    if(num % 2 === 1){
       sum = sum + num;
      
    }
    
   }
   console.log(sum,"result")
   return sum;
   
}

sumOddNumbers([1, 2, 3, 4, 5, 6, 7]);

// Expected Output: 16