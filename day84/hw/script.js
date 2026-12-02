// 1)სახელის ჩვენება
// - შექმენი input და p ელემენტი.
// - მომხმარებელმა შეიყვანოს სახელი.
// - change ივენთის გამოყენებით, პარაგრაფში გამოიტანე შეყვანილი სახელი.
const inp1 = document.getElementById("inp1")
const p1 = document.getElementById("p1")
inp1.addEventListener("change", (event) =>{
    p1.innerText = `${event.target.value}`
})

// 2)ასაკის ჩვენება
// - შექმენი რიცხვის შესაყვანი input.
// - როდესაც მომხმარებელი შეცვლის ასაკს, პარაგრაფში გამოიტანე:
//   - შენი ასაკია: 15 (მაგალითად).
const inp2 = document.getElementById("inp2")
const p2 = document.getElementById("p2")
inp2.addEventListener("change" ,  (event) =>{
    p2.innerText = `შენი ასაკია: ${event.target.value}`
})

// 3)ტექსტის ზომის შეცვლა
// - შექმენი input type="range".
// - მინიმალური მნიშვნელობა იყოს 10, მაქსიმალური 50.
// - change ივენთის გამოყენებით შეცვალე პარაგრაფის fontSize არჩეული ზომის მიხედვით.

const inp3 = document.getElementById("inp3")
const p3 = document.getElementById("p3")

inp3.addEventListener("change" ,(event) => {
    p3.style.fontSize = `${event.target.value}px`
})


// 4) Checkbox – ჰობის არჩევა
// - შექმენი სამი Checkbox:
//   - ფეხბურთი
//   - პროგრამირება
//   - კითხვა
// - მომხმარებლის მონიშვნის ან მონიშვნის მოხსნის შემდეგ პარაგრაფში გამოიტანე შესაბამისი ჰობი.
const cb1 = document.getElementById("cb1")
const cb2 = document.getElementById("cb2")
const cb3 = document.getElementById("cb3")
const p4 = document.getElementById("p4")
cb1.addEventListener("change", (event) => {
    if (p4.innerText == "ფეხბურთი"){
        p4.innerText = ""
    } 
    else{
        p4.innerText = "ფეხბურთი"
    }
})

cb2.addEventListener("change", (event) => {
    if (p4.innerText == "პროგრამირება"){
        p4.innerText = ""
    } 
    else {
        p4.innerText = "პროგრამირება"
    }
})

cb3.addEventListener("change", (event) => {
    if (p4.innerText == "ჭადრაკის თამაში"){
        p4.innerText = ""
    } 
    else {
        p4.innerText = "ჭადრაკის თამაში"
    }
})


// 5) პაროლის ჩვენება
// - შექმენი input type="password" და Checkbox.
// - Checkbox-ის მონიშვნისას პაროლის ველი გახდეს text.
// - მონიშვნის მოხსნისას ისევ გახდეს password.
const passinput = document.getElementById("passinput")
const showpass = document.getElementById("showpass")

showpass.addEventListener("change"  , (event) => {
    
})


// 6)შექმენი select, რომელშიც იქნება 4 ფერი.
// შექმენი პარაგრაფი.
// არჩეული ფერის მიხედვით შეცვალე პარაგრაფის ტექსტის ფერი.

const colorselect = document.getElementById("colorselect")
const p6 = document.getElementById("p6")

colorselect.addEventListener("change", (event) => {
    p6.style.color = event.target.value
})


// 7)შექმენი Checkbox და პარაგრაფი.
// Checkbox-ის მონიშვნისას პარაგრაფი დაიმალოს.
// მონიშვნის მოხსნისას ისევ გამოჩნდეს.
const hidecb = document.getElementById("hidecb")
const p7 = document.getElementById("p7")

hidecb.addEventListener("change", (event) => {
    if(p7.style.display == "none"){
        p7.style.display = "block"
    } 
    else{
        p7.style.display = "none"
    }
})
// 8)ქულების არჩევა
// - შექმენი select, სადაც იქნება ქულები 1-დან 10-მდე.
// - არჩევის შეცვლისას პარაგრაფში გამოიტანე:
//   - შენი შეფასებაა: 8.


const gradeselect = document.getElementById("gradeselect")
const p8 = document.getElementById("p8")

gradeselect.addEventListener("change", (event) => {
    p8.innerText = `შენი შეფასებაა: ${event.target.value}`
})
// 9)კალკულატორი
// - შექმენი ორი input type="number".
// - ორივე input-ზე გამოიყენე change ივენთი.
// - როდესაც რომელიმე რიცხვი შეიცვლება, პარაგრაფში გამოიტანე მათი ჯამი.
const number1 = document.getElementById("number1")
const number2 = document.getElementById("number2")
const p9 = document.getElementById("p9")

num1.addEventListener("change", (event) => {
    
})

