

// একটি Array-তে ১ থেকে N পর্যন্ত সংখ্যা থাকবে। কিন্তু একটি সংখ্যা নেই। তোমাকে সেটি খুঁজে বের করতে হব

const numbers = [1, 2, 4, 5, 6];

for (let i = 1; i<= numbers.length + 1; i++){
    if (!numbers.includes(i)){
        console.log("Missing number is: " + i);
        break;
    }
}



