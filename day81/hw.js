const body = document.body
// 1)1. ტექსტის შეცვლა

// შექმენი HTML-ში ერთი პარაგრაფი და ერთი ღილაკი.
// ღილაკზე დაჭერისას პარაგრაფის ტექსტი შეიცვალოს.
// ახალი ტექსტი იყოს: "Hello, JavaScript!"
const text1 = document.getElementById("p1")
const button1 = document.getElementById("button1")

button1.addEventListener("click", () =>{
    text1.innerText = "Hello, javascript"

})


// 2) შექმენი პარაგრაფი და ღილაკი.
// ღილაკზე დაჭერისას პარაგრაფი დაიმალოს.
// გამოიყენე style.display.
const text2 = document.getElementById("p2")
const button2 = document.getElementById("button2")
button2.addEventListener("click", () => {
    text2.style.display = "none"
})


// 3) შექმენი პარაგრაფი და ღილაკი.
// პირველ დაჭერაზე პარაგრაფი დაიმალოს.
// მეორე დაჭერაზე ისევ გამოჩნდეს.
// გამოიყენე if/else.
const text3 = document.getElementById("p3")
const button3 = document.getElementById("button3")
button3.addEventListener("click", () => {
    if (text3.style.display == "none"){
        text3.style.display = "block"
    } 
    else{
        text3.style.display = "none"
    }
})



// 4)  შექმენი ერთი div ელემენტი და ღილაკი.
// ღილაკზე დაჭერისას div-ის ფონი გახდეს ლურჯი.
// მეორე დაჭერაზე გახდეს ყვითელი.
const div1 = document.getElementById("div1")
const button4 = document.getElementById("button4")
button4.addEventListener("click", () =>{
    if (div1.style.backgroundColor == "blue"){
        div1.style.backgroundColor = "yellow"
    }
    else{
        div1.style.backgroundColor = "blue"
    }
})



// 5) შექმენი Like ღილაკი და პარაგრაფი, სადაც გამოჩნდება მოწონებების რაოდენობა.
// ყოველ დაჭერაზე Like-ების რაოდენობა გაიზარდოს ერთით.
// რაოდენობა დაიწყოს 0-დან.

likes = document.getElementById("likes")
like_button = document.getElementById("like")
likes.innerText = count
let count = 0

like_button.addEventListener("click", () =>{
    count = count + 1
    likes.innerText = count
})


// 6) შექმენი ვებგვერდი სათაურით, პარაგრაფით და ღილაკით.
// ღილაკზე დაჭერისას გვერდის ფონი გახდეს შავი.
// ტექსტის ფერი გახდეს თეთრი.
// მეორე დაჭერაზე ყველაფერი დაუბრუნდეს საწყის მდგომარეობას.

h1 = document.getElementById("h1")
text4 = document.getElementById("p4")
button5 = document.getElementById("button5")
button5.addEventListener("click", () =>{
    if (body.style.backgroundColor = "white"){
        body.style.backgroundColor = "black"
        text4.style.backgroundColor = "white"
    }
    else{
        body.style.backgroundColor = "white"
        text4.style.backgroundColor = "black"
    }
    
})



// 7) შექმენი სურათი და ღილაკი.
// ღილაკზე დაჭერისას სურათი შეიცვალოს სხვა სურათით.
// გამოიყენე src ატრიბუტი.





// 8) შექმენი სამი ღილაკი:
// Increase
// Decrease
// Reset
// შექმენი პარაგრაფი, რომელშიც გამოჩნდება რიცხვი.
// Increase ზრდის რიცხვს ერთით.
// Decrease ამცირებს რიცხვს ერთით.
// Reset აბრუნებს რიცხვს 0-ზე.






// 9) შექმენი პარაგრაფი და ორი ღილაკი:
// Increase Font
// Decrease Font
// პირველი ღილაკი ზრდის ტექსტის ზომას 2px-ით, მეორე ამცირებს 2px-ით.
// 10) შექმენი სამი კითხვა და თითოეულ კითხვას დაუმატე პასუხი.
// პასუხები თავდაპირველად დამალული უნდა იყოს.
// კითხვაზე დაჭერისას შესაბამისი პასუხი გამოჩნდეს.
// ხელახლა დაჭერისას დაიმალოს.








