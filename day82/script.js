const row1 = document.getElementById("row1")
const q1 = document.getElementById("q1")
const arrow1 = document.getElementById("arrow1")
const a1 = document.getElementById("a1")

row1.addEventListener("click", () => {
    if (a1.style.display === "block") {
        a1.style.display = "none"
        q1.style.fontWeight = "normal"
        q1.style.color = "#4B4C5F"
        arrow1.style.transform = "rotate(0deg)"
    } 
    else {
        a1.style.display = "block"
        q1.style.fontWeight = "bold"
        q1.style.color = "#1E1F36"
        arrow1.style.transform = "rotate(180deg)"
    }
})

const row2 = document.getElementById("row2")
const q2 = document.getElementById("q2")
const arrow2 = document.getElementById("arrow2")
const a2 = document.getElementById("a2")

row2.addEventListener("click", () => {
    if (a2.style.display === "none") {
        a2.style.display = "block"
        q2.style.fontWeight = "bold"
        q2.style.color = "#1E1F36"
        arrow2.style.transform = "rotate(180deg)"
    } 
    else {
        a2.style.display = "none"
        q2.style.fontWeight = "normal"
        q2.style.color = "#4B4C5F"
        arrow2.style.transform = "rotate(0deg)"
    }
})

const row3 = document.getElementById("row3")
const q3 = document.getElementById("q3")
const arrow3 = document.getElementById("arrow3")
const a3 = document.getElementById("a3")

row3.addEventListener("click", () => {
    if (a3.style.display === "block") {
        a3.style.display = "none"
        q3.style.fontWeight = "normal"
        q3.style.color = "#4B4C5F"
        arrow3.style.transform = "rotate(0deg)"
    } 
    else {
        a3.style.display = "block"
        q3.style.fontWeight = "bold"
        q3.style.color = "#1E1F36"
        arrow3.style.transform = "rotate(180deg)"
    }
})

const row4 = document.getElementById("row4")
const q4 = document.getElementById("q4")
const arrow4 = document.getElementById("arrow4")
const a4 = document.getElementById("a4")

row4.addEventListener("click", () => {
    if (a4.style.display === "block") {
        a4.style.display = "none"
        q4.style.fontWeight = "normal"
        q4.style.color = "#4B4C5F"
        arrow4.style.transform = "rotate(0deg)"
    } 
    else {
        a4.style.display = "block"
        q4.style.fontWeight = "bold"
        q4.style.color = "#1E1F36"
        arrow4.style.transform = "rotate(180deg)"
    }
})

const row5 = document.getElementById("row5")
const q5 = document.getElementById("q5")
const arrow5 = document.getElementById("arrow5")
const a5 = document.getElementById("a5")

row5.addEventListener("click", () => {
    if (a5.style.display === "block") {
        a5.style.display = "none"
        q5.style.fontWeight = "normal"
        q5.style.color = "#4B4C5F"
        arrow5.style.transform = "rotate(0deg)"
    } 
    else {
        a5.style.display = "block"
        q5.style.fontWeight = "bold"
        q5.style.color = "#1E1F36"
        arrow5.style.transform = "rotate(180deg)"
    }
})