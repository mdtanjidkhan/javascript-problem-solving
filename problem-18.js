
// removeDuplicate array numbers 

function removeDuplicates(arr) {
    const uniqueArr = [];
    for (const item of arr){
        if (!uniqueArr.includes(item)){
            uniqueArr.push(item);
        } 
    }
    return uniqueArr;
}

console.log(removeDuplicates([5, 5, 5, 8, 8, 10]));

// Output: [5, 8, 10]
console.log(removeDuplicates([1, 2, 3, 4, 5]));

// Output: [1, 2, 3, 4, 5]
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));

// Output: [1, 2, 3, 4, 5]