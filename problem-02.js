// ১ থেকে ১০০ পর্যন্ত জোড় সংখ্যার যোগফল
// একটি Function তৈরি করো, যেটি 1 থেকে 100 পর্যন্ত সব জোড় সংখ্যার যোগফল বের করবে।
function sumEvenNumbers() {
    let sum = 0;

    for (let num = 1; num <= 100; num++) {
        if (num % 2 === 0) {
            sum = sum + num;
        }
    }

    return sum;
}

console.log(sumEvenNumbers()); // 2550
