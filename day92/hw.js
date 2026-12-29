// 1) შექმენი მასივი students, რომელშიც შეინახავ 7 მოსწავლის სახელს. გამოიტანე ტექსტი:
// ჩვენს კლასში სწავლობს 7 მოსწავლე.
// რიცხვი აუცილებლად უნდა მიიღო length-ის გამოყენებით.
let students = [
  "nika",
  "goga",
  "gio",
  "aleqsandre",
  "gabrieli",
  "luka",
  "lasha",
];
console.log($`ჩვენს კლასში სწავლობს ${students.length} მოსწავლე`);

// 2)შექმენი მასივი 6 სხვადასხვა მანქანის ბრენდით. გამოიტანე მასივის სიგრძე და ბოლო ელემენტის ინდექსი.
let cars = ["hyundai", "BMW", "mercedes", "toyota", "ford", "opel"];
console.log(cars.length);
console.log(cars.indexOf("opel"));
// 3)შექმენი მასივი cities, რომელშიც შეინახავ 4 ქალაქის სახელს. toString()-ის გამოყენებით გადააქციე მასივი ტექსტად და გამოიტანე კონსოლში.
let cities = ["tbilisi", "batumi", "qutaisi", "rustavi"];
let citiestext = cities.toString();
console.log(citiestext);
// 4)შექმენი მასივი scores, რომელშიც იქნება 5 რიცხვი. გამოიყენე toString() და მიიღე შემდეგი ფორმატის ტექსტი:
// 10,20,15,18,12
let scores = [10, 20, 15, 18, 12];
let scorestext = scores.toString();
console.log(scorestext);
// 5)შექმენი მასივი 5 ცხოველით. შეინახე toString()-ის შედეგი ცალკე ცვლადში და გამოიტანე მისი ტიპი typeof-ის გამოყენებით.
let animals = ["dog", "cat", "horse", "bear", "wolf"];
let animalstext = animals.toString();
console.log(animalstext);
console.log(typeof animalstext);

// 6)შექმენი მასივი კვირის 7 დღით.
//  გამოიტანე ორშაბათი.
//  გამოიტანე პარასკევი.
//  გამოიტანე კვირა.
//  ამოიტანე ბოლო დღე უარყოფითი ინდექსით.
const days = [
  "ორშაბათი",
  "სამშაბათი",
  "ოთხშაბათი",
  "ხუთშაბათი",
  "პარასკევი",
  "შაბათი",
  "კვირა",
];

console.log(days[0]);
console.log(days[4]);
console.log(days[6]);
console.log(days.at(-1));

// 7) ["JavaScript", "არის", "ძალიან", "საინტერესო", "ენა"]
// join()-ის გამოყენებით შექმენი ერთი წინადადება, სადაც სიტყვებს შორის დაშორება იქნება.
const words = ["JavaScript", "არის", "ძალიან", "საინტერესო", "ენა"];
const sentence = words.join(" ");
console.log(sentence);

// 8) შექმენი მასივი 5 საჭმელით. გამოიტანე ყველა ელემენტი ერთმანეთისგან გამოყოფილი | სიმბოლოთი.
const foods = ["ხინკალი", "მწვადი", "შაურმა", "პიცა", "ბურგერი"];
console.log(foods.join(" | "));
// 9) შექმენი მასივი 3 ხილით. push()-ის გამოყენებით დაამატე კიდევ 2 ხილი. ბოლოს გამოიტანე განახლებული მასივი.
const fruits = ["ვაშლი", "ბანანი", "ფორთოხალი"];
fruits.push("მსხალი", "ატამი");
console.log(fruits);

// 10)შექმენი ცარიელი მასივი shoppingList.
// push()-ის გამოყენებით თანმიმდევრობით დაამატე 5 პროდუქტი. ბოლოს გამოიტანე სრული სია join()-ის გამოყენებით.
const shoppingList = [];
shoppingList.push("პური", "რძე", "კვერცხი", "ყველი", "კარაქი");
console.log(shoppingList.join(","));
// 11)შექმენი მასივი 5 ცხოველით. გამოიყენე pop() და წაშალე ბოლო ცხოველი. გამოიტანე განახლებული მასივი.
const animals2 = ["ძაღლი", "კატა", "ცხენი", "დათვი", "მელა"];
animals2.pop();
console.log(animals2);
