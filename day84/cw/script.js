// 2) ქალაქის არჩევა
// შექმენი select, რომელშიც იქნება რამდენიმე ქალაქი.
// მომხმარებლის მიერ ქალაქის არჩევის შემდეგ პარაგრაფში გამოიტანე:
// შენ აირჩიე თბილისი.
const body = document.body
const city = document.getElementById("city")
const choice = document.getElementById("choice")

city.addEventListener("change", (event) =>{
    choice.innerText = `შენ აირჩიე ${event.target.value}`
})