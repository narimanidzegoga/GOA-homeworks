// 1.
// შექმენი h1 სათაური და 2 ღილაკი.
// ღილაკზე „Uppercase“ დაჭერისას სათაურს დაუმატე კლასი uppercase.
// ამავე დროს setAttribute()-ით დაამატე title ატრიბუტი.
// ღილაკზე „Reset“ დაჭერისას წაშალე კლასი და title ატრიბუტი.
const h1 = document.getElementById("h1");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
btn1.addEventListener("click", () => {
  h1.classList.add("uppercase");
  h1.setAttribute("title", "uppercase");
});
btn2.addEventListener("click", () => {
  h1.classList.remove("uppercase");
  h1.removeAttribute("title");
});

// 2.
//  შექმენი სურათი.
//  ღილაკზე „Hide“ დაჭერისას დაუმატე კლასი hidden.
//  წაშალე სურათის alt ატრიბუტი.
//  ღილაკზე „Show“ დაჭერისას წაშალე hidden კლასი და აღადგინე alt ატრიბუტი.

const img1 = document.getElementById("img1");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");

btn3.addEventListener("click", () => {
  img1.classList.add("hidden");
  img1.removeAttribute("alt");
});

btn4.addEventListener("click", () => {
  img1.classList.remove("hidden");
  img1.setAttribute("alt", "image of number 1");
});

// 3.
//  შექმენი სახელი და გვარის ორი Input.
//  ღილაკზე „Focus Style“ დაჭერისას ორივეს დაუმატე კლასი focused.
//  setAttribute()-ით დაამატე placeholder.
//  ღილაკზე „Reset“ დაჭერისას წაშალე კლასი და placeholder ატრიბუტი.

const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const btn5 = document.getElementById("btn5");
const btn6 = document.getElementById("btn6");

btn5.addEventListener("click", () => {
  input1.classList.add("focused");
  input2.classList.add("focused");

  input1.setAttribute("placeholder", "name");
  input2.setAttribute("placeholder", "age");
});

btn6.addEventListener("click", () => {
  input1.classList.remove("focused");
  input2.classList.remove("focused");

  input1.removeAttribute("placeholder");
  input2.removeAttribute("placeholder");
});

// 4.
// შექმენი ერთი ღილაკი „Submit“.
// ღილაკზე დაჭერისას დაუმატე კლასი loading.
// setAttribute()-ით დაუმატე disabled ატრიბუტი.
// მეორე ღილაკით მოაშორე loading კლასი და disabled ატრიბუტი.

const submitBtn = document.getElementById("btn7");
const enableBtn = document.getElementById("btn8");

submitBtn.addEventListener("click", () => {
  submitBtn.classList.add("loading");
  submitBtn.setAttribute("disabled", "");
});

enableBtn.addEventListener("click", () => {
  submitBtn.classList.remove("loading");
  submitBtn.removeAttribute("disabled");
});

// 5.
//  შექმენი 3 პარაგრაფი.
//  შექმენი ღილაკი „Highlight All“.
//  სამივე პარაგრაფს დაუმატე კლასი highlight.
//  თითოეულს setAttribute()-ით დაუმატე title.
//  ღილაკით „Remove Highlight“ წაშალე კლასი და title ატრიბუტი.
// საშუალო სირთულის დავალებები
const p1 = document.getElementById("p1");
const p2 = document.getElementById("p2");
const p3 = document.getElementById("p3");
const btn9 = document.getElementById("btn9");
const btn10 = document.getElementById("btn10");

btn9.addEventListener("click", () => {
  p1.classList.add("highlight");
  p2.classList.add("highlight");
  p3.classList.add("highlight");

  p1.setAttribute("title", "highlighted");
  p2.setAttribute("title", "highlighted");
  p3.setAttribute("title", "highlighted");
});

btn10.addEventListener("click", () => {
  p1.classList.remove("highlight");
  p2.classList.remove("highlight");
  p3.classList.remove("highlight");

  p1.removeAttribute("title");
  p2.removeAttribute("title");
  p3.removeAttribute("title");
});

// 6.
// შექმენი Input, სადაც მომხმარებელი შეიყვანს ასაკს.
// შექმენი ღილაკი „Check Age“.
// თუ ასაკი 18 ან მეტია, პარაგრაფს დაუმატე კლასი success.
// თუ ნაკლებია, დაუმატე კლასი error.
// ორივე შემთხვევაში setAttribute()-ით დაამატე title.
// Reset ღილაკმა უნდა წაშალოს ორივე კლასი და title ატრიბუტი.
const input3 = document.getElementById("input3");
const p4 = document.getElementById("p4");
const btn11 = document.getElementById("btn11");
const btn12 = document.getElementById("btn12");

btn11.addEventListener("click", () => {
  const age = Number(input3.value);
  p4.classList.remove("success", "error");

  if (age >= 18) {
    p4.classList.add("success");
    p4.setAttribute("title", "adult");
  } else {
    p4.classList.add("error");
    p4.setAttribute("title", "minor");
  }
});

btn12.addEventListener("click", () => {
  p4.classList.remove("success", "error");
  p4.removeAttribute("title");
});

// 7.
// შექმენი სურათი და სამი ღილაკი: Small, Medium, Large.
// თითოეულ ღილაკზე დაჭერისას შეცვალე სურათის width ატრიბუტი setAttribute()-ით.
// სურათს დაუმატე კლასი resized.
// Reset ღილაკმა უნდა წაშალოს resized კლასი და width ატრიბუტი.
const img2 = document.getElementById("img2");
const btn13 = document.getElementById("btn13");
const btn14 = document.getElementById("btn14");
const btn15 = document.getElementById("btn15");
const btn16 = document.getElementById("btn16");

btn13.addEventListener("click", () => {
  img2.setAttribute("width", "100");
  img2.classList.add("resized");
});

btn14.addEventListener("click", () => {
  img2.setAttribute("width", "200");
  img2.classList.add("resized");
});

btn15.addEventListener("click", () => {
  img2.setAttribute("width", "400");
  img2.classList.add("resized");
});

btn16.addEventListener("click", () => {
  img2.classList.remove("resized");
  img2.removeAttribute("width");
});

// 8.
//  შექმენი 3 ლინკი სხვადასხვა საიტზე.
//  ღილაკზე „Open in New Tab“ დაჭერისას თითოეულ ლინკს დაუმატე target="_blank" ატრიბუტი.
//  დაუმატე კლასი external-link.
//  ღილაკზე „Reset Links“ წაშალე target ატრიბუტი და external-link კლასი.
const link1 = document.getElementById("link1");
const link2 = document.getElementById("link2");
const link3 = document.getElementById("link3");
const btn17 = document.getElementById("btn17");
const btn18 = document.getElementById("btn18");

btn17.addEventListener("click", () => {
  link1.setAttribute("target", "_blank");
  link2.setAttribute("target", "_blank");
  link3.setAttribute("target", "_blank");

  link1.classList.add("external-link");
  link2.classList.add("external-link");
  link3.classList.add("external-link");
});

btn18.addEventListener("click", () => {
  link1.removeAttribute("target");
  link2.removeAttribute("target");
  link3.removeAttribute("target");

  link1.classList.remove("external-link");
  link2.classList.remove("external-link");
  link3.classList.remove("external-link");
});

// 9.
//  შექმენი Textarea.
//  შექმენი ღილაკი „Add Comment“.
//  დაჭერისას Textarea-ს დაუმატე კლასი comment-active.
// setAttribute()-ით დაამატე maxlength="200".
//  ღილაკმა „Reset“ უნდა წაშალოს კლასი და maxlength ატრიბუტი.
const textarea1 = document.getElementById("textarea1");
const btn19 = document.getElementById("btn19");
const btn20 = document.getElementById("btn20");

btn19.addEventListener("click", () => {
  textarea1.classList.add("comment-active");
  textarea1.setAttribute("maxlength", "200");
});

btn20.addEventListener("click", () => {
  textarea1.classList.remove("comment-active");
  textarea1.removeAttribute("maxlength");
});

// 10.
// შექმენი ერთი სურათი.
// შექმენი ღილაკები: Blur, Brightness, Sepia.
// შესაბამის ღილაკზე დაჭერისას სურათს დაუმატე შესაბამისი კლასი.
// setAttribute()-ით დაამატე title შესაბამისი ფილტრის სახელით.
// Remove Filter ღილაკმა უნდა წაშალოს ყველა ფილტრის კლასი და title ატრიბუტი.
const img3 = document.getElementById("img3");
const btn21 = document.getElementById("btn21");
const btn22 = document.getElementById("btn22");
const btn23 = document.getElementById("btn23");
const btn24 = document.getElementById("btn24");

btn21.addEventListener("click", () => {
  img3.classList.add("blur");
  img3.setAttribute("title", "blur");
});

btn22.addEventListener("click", () => {
  img3.classList.add("brightness");
  img3.setAttribute("title", "brightness");
});

btn23.addEventListener("click", () => {
  img3.classList.add("sepia");
  img3.setAttribute("title", "sepia");
});

btn24.addEventListener("click", () => {
  img3.classList.remove("blur", "brightness", "sepia");
  img3.removeAttribute("title");
});
