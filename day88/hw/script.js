// 1.
//  შექმენი 5 ღილაკი სხვადასხვა სახელით.
//  querySelectorAll()-ით წამოიღე ყველა ღილაკი.
//  for loop-ით თითოეულ ღილაკს დაუმატე click Event.
//  დაჭერისას კონკრეტული ღილაკის ტექსტი შეიცვალოს და გახდეს Clicked!.
const buttons1 = document.querySelectorAll(".btn1");
for (let i = 0; i < buttons1.length; i++) {
  buttons1[i].addEventListener("click", () => {
    buttons1[i].innerHTML = "clicked";
  });
}
// 2.
//  შექმენი 5 პარაგრაფი, რომლებშიც ჩაწერ სტუდენტების ქულებს.
//  querySelectorAll()-ით წამოიღე ყველა პარაგრაფი.
//  for loop-ით შეამოწმე თითოეული სტუდენტის ქულა.
//  თუ ქულა 50-ზე მეტია, პარაგრაფი გამწვანდეს.
//  სხვა შემთხვევაში გაწითლდეს.
p1 = document.querySelectorAll(".p1");
for (let i = 0; i < p1.length; i++) {
  if (Number(p1[i].innerHTML) > 50) {
    p1[i].style.color = "green";
  } else {
    p1[i].style.color = "red";
  }
}

// 3.
//  შექმენი 4 img ელემენტი.
//  querySelectorAll()-ით წამოიღე ყველა სურათი.
//  for loop-ის გამოყენებით თითოეულ სურათს შეუცვალე სიგანე და სიმაღლე.
//  ყოველ მეორე სურათს დაუმატე განსხვავებული Border.
const img1 = document.querySelectorAll(".img1");
for (let i = 0; i < img1.length; i++) {
  img1[i].style.width = "200px";
  img1[i].style.height = "250px";
  if (i % 2 == 0) {
    img1[i].style.border = "5px solid red";
  } else {
    img1[i].style.border = "10px solid green";
  }
}

// 4.
//  შექმენი 5 დავალება li ელემენტების სახით.
//  წამოიღე ყველა li querySelectorAll()-ით.
//  for loop-ით თითოეულს დაუმატე click Event.
//  კონკრეტულ დავალებაზე დაჭერისას მისი ტექსტი გადაიხაზოს (text-decoration: line-through).
//  ხელმეორედ დაჭერისას გადახაზვა მოიხსნას.
const task = document.querySelectorAll(".task");
for (let i = 0; i < task.length; i++) {
  task[i].addEventListener("click", (event) => {
    if (task[i].style.textDecoration == "") {
      task[i].style.textDecoration = "line-through";
    } else {
      task[i].style.textDecoration = "";
    }
  });
}

// 5.
//  შექმენი 6 პროდუქტის div.
//  თითოეულში ჩაწერე პროდუქტის სახელი და ფასი.
//  შექმენი ღილაკი Hide Even Products.
//  querySelectorAll()-ით წამოიღე ყველა პროდუქტი.
//  ღილაკზე დაჭერისას დამალე ყველა ლუწ ინდექსზე მყოფი პროდუქტი.

const button1 = document.getElementById("hide");
const products = document.querySelectorAll(".product");
button1.addEventListener("click", () => {
  for (let i = 0; i < products.length; i++) {
    if (i % 2 === 0) {
      if (products[i].style.display == "none") {
        products[i].style.display = "block";
      } else {
        products[i].style.display = "none";
      }
    }
  }
});

// 6.
//  შექმენი 5 სურათი.
//  თითოეულ სურათს დაუმატე click Event.
//  სურათზე დაჭერისას მხოლოდ მას უნდა შეეცვალოს Border.
//  თუ სხვა სურათს დააჭერ, წინა სურათს Border უნდა მოეხსნას და ახალი სურათი მოინიშნოს.
const img2 = document.querySelectorAll(".img2");
for (let i = 0; i < img2.length; i++) {
  img2[i].addEventListener("click", () => {
    for (let i = 0; i < img2.length; i++) {
      img2[i].style.border = "none";
    }
    img2[i].style.border = "5px solid black";
  });
}

// 7.
//  შექმენი 5 პროდუქტის div.
//  თითოეულში ჩაწერე პროდუქტის ფასი.
//  querySelectorAll()-ით წამოიღე ყველა პროდუქტი.
//  შექმენი ღილაკი Apply Discount.
//  დაჭერისას for loop-ით ყველა პროდუქტს შეუმცირე ფასი 20%-ით.
//  ახალი ფასი გამოიტანე შესაბამის პროდუქტში.
products2 = document.querySelectorAll(".product2");
discountbtn = document.getElementById("discount");
discountbtn.addEventListener("click", () => {
  for (let i = 0; i < products2.length - 1; i++) {}
});
// ver gavige
// 8.
//  შექმენი 6 პარაგრაფი სხვადასხვა ტექსტით.
//  შექმენი სამი ღილაკი: Small, Medium, Large.
//  querySelectorAll()-ით წამოიღე ყველა პარაგრაფი.
//  ღილაკზე დაჭერისას ყველა პარაგრაფს შეუცვალე ტექსტის ზომა შესაბამისი ღილაკის მიხედვით.
p2 = document.querySelectorAll(".p2");
small = document.getElementById("smallbtn");
medium = document.getElementById("mediumbtn");
big = document.getElementById("bigbtn");

small.addEventListener("click", () => {
  for (let i = 0; i < p2.length; i++) {
    p2[i].style.fontSize = "10px";
  }
});
medium.addEventListener("click", () => {
  for (let i = 0; i < p2.length; i++) {
    p2[i].style.fontSize = "25px";
  }
});
big.addEventListener("click", () => {
  for (let i = 0; i < p2.length; i++) {
    p2[i].style.fontSize = "50px";
  }
});
