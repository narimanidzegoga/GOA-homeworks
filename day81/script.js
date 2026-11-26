// 1) მოხმარებელს შემოაყვანინე ასაკი და შეამოწმე არის თუ არა ეს ასაკი 20სა და 30ს შორის
age = number(prompt("enter your age: "))
if (age > 20 && age < 30){
    return true
}

// 2) html ში შექმენი ღილაკი ტექსტით show input,
// დომის გამოყენებით საიტზე მომხმარებელს შემოაყვანინე ინფორმაცია და შემდეგ ეგ შემოყვანილი ინფორმაცია გამოიტანე საიტზე ღილაკზე თითი დაჭერის შემდედგ

const body = document.body
let number = prompt("enter a number")
const mybtn = document.getElementById("mybtn")

mybtn.addEventListener("click", () => {
    let user_number = document.createElement("p")
    user_number.innerHTML = number
    body.appendChild(user_number)
})