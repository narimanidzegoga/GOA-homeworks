// 1)შექმენით Arrow Function, რომელსაც გადაეცემა ტექსტი და დააბრუნებს ტექსტის სიგრძეს.
const text_length = (text) => text.length
console.log(text_length("hello"))


// 2) შექმენით Function Expression, რომელსაც გადაეცემა პროდუქტის ფასი და ფასდაკლების პროცენტი. დააბრუნეთ საბოლოო ფასი.
const expression = function(price,sale){
    return final_price = (price * sale) / 100
}

// 3) შექმენით Arrow Function, რომელსაც გადაეცემა რიცხვი და დააბრუნებს "Even" თუ ლუწია  ან "Odd" თუ კენტია
const odd_or_even = (number) => {
    if (number % 2 == 0){
        return "Even"
    }
    else{
        return "Odd"
    }
}

// 4) შექმენით Arrow Function, რომელსაც გადაეცემა მოსწავლის ქულა.
// თუ ქულა მეტია ან ტოლია 90-ზე — "Excellent"
// თუ მეტია ან ტოლია 70-ზე — "Good"
// თუ მეტია ან ტოლია 50-ზე — "Passed"
// სხვა შემთხვევაში — "Failed"

const grade = (mark) => {
    if (mark >= 90){
        return "Excellent"
    }
    if (mark >= 70){
        return "Good"
    }
    if (mark >= 50){
        return "Passed"
    }
    else{
        return "Failed"
    }

}

// 5) შექმენი ცვლადი score. თუ ქულა 50 ან მეტია, გამოიტანე "Passed", სხვა შემთხვევაში "Failed".
let score = 50
let result = (score >= 50) ? "passed" : "Failed"