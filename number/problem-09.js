// Problem: একটি Array থেকে কতগুলো Positive Number আছে তা Count করো।

function contPositiveNumbers(numbers){
    let count = 0;
    for (const num of numbers){
        if(num > 0){
            count +=3
        }
    }
    console.log(count);
    return count;
}
contPositiveNumbers([-2, 5, 0, 8, -1, 10]);

// Expected Output: 3