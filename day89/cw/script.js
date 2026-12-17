// 1)- შექმენი ღილაკი და ცარიელი <p> ელემენტი.
// ღილაკზე დაჭერისას 3 წამის შემდეგ <p>-ში გამოაჩინე ტექსტი: "Hello, World!".
// დაჭერისთანავე ტექსტი არ უნდა გამოჩნდეს.
const p1 = document.getElementById("p1");
const btn1 = document.getElementById("btn1");
btn1.addEventListener("click", () => {
  setTimeout(() => {
    p1.innerHTML = "Hello,World!";
  }, 3000);
});
// 2) - შექმენი ღილაკი "Unlock Secret".
// შექმენი დამალული div, რომელშიც წერია "You unlocked the secret!".
// ღილაკზე დაჭერისას გამოაჩინე "Verifying...".
// 3 წამის შემდეგ დამალე ეს ტექსტი და გამოაჩინე საიდუმლო შეტყობინება.
// ღილაკი გათიშე, რათა მომხმარებელმა პროცესი თავიდან ვეღარ დაიწყოს.
const secretbutton = document.getElementById("secret");
const verify = document.getElementById("verify");
const div1 = document.getElementById("div1");
div1.style.display = "none";
secretbutton.addEventListener("click", () => {
  verify.innerHTML = "Veryfying...";
  setTimeout(() => {
    div1.style.display = "block";
    verify.style.display = "none";
  }, 3000);
});

setTimeout(() => {
    secretbutton.disabled = true;
}, 3000);
