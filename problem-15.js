// একটি Function তৈরি করো, যেটি Array থেকে দ্বিতীয় ক্ষুদ্রতম Unique Number Return করবে।



function findSecondSmallest(numbers){
    let smallest = Infinity;
   let SecondSmallest = Infinity;

     for(const num of numbers){
        if(num < smallest){
            SecondSmallest = smallest;
            smallest = num;
        } else if(num < SecondSmallest && num > smallest){
            SecondSmallest = num
        }
     }
     return SecondSmallest;
}


console.log(findSecondSmallest([-10, -5, -20, 0]));
// -10
console.log(findSecondSmallest([10, 5, 5, 20, 8]));
// 8
// console.log(findSecondSmallest([10, 5, 20, 8, 15]));
// 8