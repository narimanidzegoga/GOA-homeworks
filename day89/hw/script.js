// 1)  შექმენი ერთი div, რომლის საწყისი ფერია წითელი.
//  შექმენი ღილაკი.
//  ღილაკზე დაჭერისას 2 წამის შემდეგ div-ის ფერი შეცვალე ლურჯით.
const div1 = document.getElementById("div1");
const button1 = document.getElementById("button1");
div1.style.backgroundColor = "red";
button1.addEventListener("click", () => {
  setTimeout(() => {
    div1.style.backgroundColor = "blue";
  }, 2000);
});

// 2) შექმენი შეტყობინება: "Welcome to our website!".
//  გვერდის ჩატვირთვისას 5 წამის შემდეგ შეტყობინება დამალე
//  მომხმარებელმა შეტყობინება თავიდანვე უნდა დაინახოს.

const h1 = document.getElementById("h1");
setTimeout(() => {
  h1.style.display = "none";
}, 5000);

// 3) შექმენი ღილაკი "Load Data".
//  შექმენი <p> ელემენტი.
//  ღილაკზე დაჭერისას გამოაჩინე "Loading...".
//  3 წამის შემდეგ შეცვალე ტექსტით "Data Loaded Successfully!".

const button2 = document.getElementById("button2");
const p1 = document.getElementById("p1");
p1.style.display = "none";
button2.addEventListener("click", () => {
  p1.style.display = "block";
  setTimeout(() => {
    p1.innerHTML = "Data Loaded succesfully!";
  }, 3000);
});

// 4)შექმენი ღილაკი "Click Me".
//  დაჭერისას ღილაკი გათიშე
//  3 წამის შემდეგ კვლავ გააქტიურე.
//  სანამ ღილაკი გათიშულია, მასზე დაჭერა შეუძლებელი უნდა იყოს.
const button3 = document.getElementById("button3");
button3.addEventListener("click", () => {
  button3.disabled = true;
  setTimeout(() => {
    button3.disabled = false;
  }, 3000);
});

// 5)  შექმენი ღილაკი და დამალული სურათი.
//  ღილაკზე დაჭერისას 2 წამის შემდეგ გამოაჩინე სურათი.
//  სურათი დაჭერამდე დამალული უნდა იყოს.
const img1 = document.getElementById("img1");
const button4 = document.getElementById("button4");
img1.style.display = "none";
button4.addEventListener("click", () => {
  setTimeout(() => {
    img1.style.display = "block";
  }, 2000);
});

// 6) შექმენი ერთი დიდი div.
//  შექმენი ღილაკი "Start".
//  დაჭერისას:
//    1 წამში ფერი გახდეს წითელი.
//    კიდევ 1 წამში გახდეს ყვითელი.
//    კიდევ 1 წამში გახდეს მწვანე.
//  გამოიყენე სამი setTimeout().
const div2 = document.getElementById("div2");
const button5 = document.getElementById("button5");

button5.addEventListener("click", () => {
  setTimeout(() => {
    div2.style.backgroundColor = "red";
  }, 1000);

  setTimeout(() => {
    div2.style.backgroundColor = "yellow";
  }, 2000);

  setTimeout(() => {
    div2.style.backgroundColor = "green";
  }, 3000);
});

// 7)  შექმენი ვებგვერდი სათაურითა და ტექსტით.
//  გვერდის გახსნიდან 4 წამის შემდეგ გამოაჩინე სარეკლამო ბანერი.
//  ბანერში დაამატე ღილაკი "Close".
//  ღილაკზე დაჭერისას ბანერი გაქრეს.

// 8) შექმენი ორი ღილაკი: "Red" და "Blue".
//  რომელიმე ღილაკზე დაჭერისას 2 წამის შემდეგ ეკრანის ფონი შესაბამის ფერზე შეიცვალოს.
//  თუ მომხმარებელი ამ 2 წამის განმავლობაში მეორე ღილაკსაც დააჭერს, საბოლოოდ ბოლო დაჭერილი ღილაკის ფერი უნდა გამოჩნდეს.
//  გამოიყენე clearTimeout() და setTimeout()

const redbtn = document.getElementById("redbtn");
const bluebtn = document.getElementById("bluebtn");

let colortimeout;

redbtn.addEventListener("click", () => {
  clearTimeout(colortimeout);
  colortimeout = setTimeout(() => {
    document.body.style.backgroundColor = "red";
  }, 2000);
});

bluebtn.addEventListener("click", () => {
  clearTimeout(colortimeout);
  colortimeout = setTimeout(() => {
    document.body.style.backgroundColor = "blue";
  }, 2000);
});
