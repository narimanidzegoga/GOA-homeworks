// 1) შექმენი HTML გვერდი, რომელზეც იქნება:
// <h1> რიცხვის გამოსატანად.
// Start ღილაკი.
// Stop ღილაკი.
// პირობები:
// თავდაპირველად რიცხვი უნდა იყოს 0.
// Start ღილაკზე დაჭერისას რიცხვი ყოველ წამში გაიზარდოს 1-ით.
// Stop ღილაკზე დაჭერისას მთვლელი გაჩერდეს.
let number = 0;
let start = false;
let stop;

let numText = document.getElementById("num");
let startBtn = document.getElementById("start");
let stopBtn = document.getElementById("stop");

startBtn.addEventListener("click", function () {
  if (start == false) {
    start = true;
    stop = setInterval(function () {
      number = number + 1;
      numText.innerText = number;
    }, 1000);
  }
});

stopBtn.addEventListener("click", function () {
  clearInterval(stop);
  start = false;
});

// 2) შექმენი პროგრესის ზოლი.

// პირობები:
// შექმენი გარე div და მის შიგნით კიდევ ერთი div.
// შიდა div-ის სიგანე თავდაპირველად იყოს 0%.
// Start ღილაკზე დაჭერისას სიგანე ყოველ წამში გაიზარდოს 5%-ით.
// როდესაც სიგანე მიაღწევს 100%-ს, ტაიმერი ავტომატურად გაჩერდეს.
// Stop ღილაკით შესაძლებელი იყოს პროცესის შეჩერება.

let width = 0;
let barTimer;
const div1 = document.getElementById("div1");
const div2 = document.getElementById("div2");
const startbtn = document.getElementById("startbtn");
const stopbtn = document.getElementById("stopbtn");

div2.style.width = width + "%";
div2.style.width = "5%";
startbtn.addEventListener("click", () => {
  barTimer = setInterval(() => {
    if (width < 100) {
      width = width + 5;
      div2.style.width = width + "%";
    }
    if (width >= 100) {
      clearInterval(barTimer);
    }
  }, 1000);
});

stopbtn.addEventListener("click", () => {
  clearInterval(barTimer);
});
