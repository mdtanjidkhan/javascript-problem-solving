
// Find Common Elements
// তোমাকে দুটি Array দেওয়া হবে। তোমার কাজ হলো দুইটি Array-তেই যেসব Number আছে, সেগুলো বের করা।

function findCommonElements(arr1, arr2) {
      const commonEle = [];
      const seen = []
      for (const num of arr1){
        if(arr2.includes(num) && !commonEle.includes(num)){
            commonEle.push(num);
        } else if(!seen.includes(num)){
            seen.push(num);
        }
      }
      return commonEle;
}

// তোমার seen Array এখানে প্রয়োজন নেই। কারণ commonEle.includes(num) দিয়েই Duplicate আটকানো হচ্ছে।

function findCommonElements(arr1, arr2) {
    const commonEle = [];

    for (const num of arr1) {
        if (arr2.includes(num) && !commonEle.includes(num)) {
            commonEle.push(num);
        }
    }

    return commonEle;
}

console.log(findCommonElements([1, 2, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
// Output: [3, 4, 5]

console.log(findCommonElements([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));
// Output: [3, 4, 5]

console.log(findCommonElements([10, 20, 30], [40, 50, 60]));
// Output: []

console.log(findCommonElements([1, 2, 2, 3], [2, 2, 4]));
// Output: [2]