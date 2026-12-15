// 2) 
// შექმენი HTML-ში 5 div, თითოეულში ჩაწერე პროდუქტის სახელი.
// JavaScript-ში querySelectorAll()-ით წამოიღე ყველა div.
// for loop-ის გამოყენებით თითოეულ div-ს შეუცვალე Background Color.
// ყოველ მეორე პროდუქტს განსხვავებული ფერი მიანიჭე.
// გამოიყენე if/else, რათა:
// კენტ ინდექსზე მყოფ პროდუქტებს ჰქონდეთ მწვანე ფონი.
// ლუწ ინდექსზე მყოფ პროდუქტებს ჰქონდეთ ლურჯი ფონი.

const parts = document.querySelectorAll("div")
for (let i = 0;i < parts.length;i++) {
    if (parts[i] % 2 == 0){
        parts[i].style.backgroundColor = "blue"
        parts[i].style.color = "white"
    }
    else{
        parts[i].style.backgroundColor = "green"
        parts[i].style.color = "white"
    }
}