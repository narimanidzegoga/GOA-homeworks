// დაწერეთ პროგრამა რომელიც კონსოლში გამოპრინტავს რიცხვებს 0 დან 10-ის ჩათვლით.

for (let i = 0; i < 11; i++){
    console.log(i)
}

// დაწერეთ პროგრამა, რომელიც ბეჭდავს ლუწ რიცხვებს 1-დან 20-მდე for loop-ის გამოყენებით.
for (let i = 1; i < 21; i++){
    if (i % 2 == 0){
        console.log(i)
    }
}
// დაწერეთ პროგრამა, რომელიც სთხოვს მომხმარებელს შეიყვანოს რიცხვი და დაბეჭდოს "Hello!" იმდენჯერ რამდენსაც უდრის ეს შეყვანილი რიცხვი.

let number = prompt("enter a number")
for (let i = 0; i < number; i++){
    console.log("Hello!")
}

// დაწერეთ პროგრამა, რომელიც გამოთვლის რიცხვების ჯამს 1-დან 100-მდე for loop-ის გამოყენებით და დაბეჭდავს შედეგს.
let total = 0
for (let i = 1; i < 101; i++){
    total = total + i
}
console.log(total)
// დაწერეთ პროგრამა, რომელიც გამოთვლის კენტი რიცხვების ჯამს 1-დან 100-მდე და დაბეჭდავს შედეგს.
let odd_total = 0
for (let i = 1; i < 100; i++){
    if (i % 2 == 1){
        odd_total = odd_total + i
    }
}
console.log(total)
// გამოიყენეთ do...while ციკლი 10-დან 1-მდე დასათვლელად.

// გამოიყენეთ for loop 1-დან 30-მდე 3-ის ჯერადების დასაბეჭდად.
let numbers3 = 0
for (let i = 0; i < 30; i++){
    if (numbers3 % 3 == 0){
        numbers3 = numbers3 + i
    }
}
console.log(total)
// გამოიყენეთ for loop 4-ის გამრავლების ცხრილის დასაბეჭდად (4 × 1-დან 4 × 10-მდე).

for (let i = 1; i < 10; i++){
    console.log(`4 x ${i}`)
}

// გამოიყენეთ for ლუპი, რათა დათვალოთ სიმბოლოების რაოდენობა სტრიქონში "Academy" და დაბეჭდოთ შედეგი.
let word = "academy"
let count = 0
for (let i = 0; i <= word.length;i++){
    count = count + 1
}
console.log(count)
// გამოიყენეთ for ციკლი „დიახ“-ის დასაბეჭდად, თუ რიცხვი 5-ზე ნაკლებია და „არა“, თუ ის აღწევს ან აღემატება 5-ს. რიცხვების შუალედად აიღეთ -10 და 10.
for (let i = -10; i <= 10; i++){
    if (i < 5){
        console.log("დიახ")
    } 
    else{
        console.log("არა")
    }
}
// გამოიყენეთ for loop 20-დან 10-მდე რიცხვების დასაბეჭდად.
for (let i = 20; i > 10; i--){
    console.log(i)
}

