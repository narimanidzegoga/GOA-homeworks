// 1) შექმენი მასივი cities, რომელშიც შეინახავ 4 ქალაქის სახელს.
//  toString()-ის გამოყენებით გადააქციე მასივი ტექსტად და გამოიტანე კონსოლში.

let cities = ["batumi", "tbilisi", "qutaisi", "jinvali"];
let cities_text = cities.toString();
console.log(cities_text);

// 2) შექმენი მასივი 5 ფილმით.
// გამოიტანე პირველი ფილმი at()-ის გამოყენებით.
// გამოიტანე მესამე ფილმი.
// გამოიტანე ბოლო ფილმი უარყოფითი ინდექსის გამოყენებით.
let movies = [
  "avengers",
  "thor",
  "ant-man",
  "interstellar",
  "guardians of the galaxy",
];
console.log(movies.at(0));
console.log(movies[2]);
console.log(movies.at(-1));

// 3) შექმენი მასივი 6 თამაშით.
// წაშალე ბოლო თამაში.
// შეინახე წაშლილი თამაში ცალკე ცვლადში.
// გამოიტანე წაშლილი თამაშის სახელი.
// გამოიტანე დარჩენილი თამაშების რაოდენობა.
let games = [
  "chess",
  "fortnite",
  "sudoku",
  "minecraft",
  "car parking multiplayer 2",
  "tetris",
];
let games_popped = games.pop();
console.log(games_popped);
console.log(games.length);

// 4) შექმენი მასივი cart, რომელშიც იქნება 4 პროდუქტი.
// დაამატე ორი ახალი პროდუქტი push()-ით.
// წაშალე ბოლო პროდუქტი pop()-ით.
// გამოიტანე საბოლოო კალათა.
// გამოიტანე კალათაში არსებული პროდუქტების რაოდენობა.
let cart = ["chicken", "milk", "cocacola", "eggs"];
cart.push("cheese");
cart.push("cottage cheese");
cart.pop();
console.log(cart);
console.log(cart.length);

// 5) შექმენი მასივი 3 კონტაქტით.
// დაამატე 3 ახალი კონტაქტი.
// წაშალე ბოლო ორი კონტაქტი.
// გამოიტანე პირველი კონტაქტი.
// გამოიტანე ბოლო კონტაქტი.
// გამოიტანე რამდენი კონტაქტი დარჩა.
// გამოიტანე ყველა კონტაქტი ერთმანეთისგან გამოყოფილი - სიმბოლოთი.
let contacts = ["mom", "dad", "sister"];
contacts.push("grandma");
contacts.push("uncle");
contacts.push("teacher");
contacts.pop();
contacts.pop();
console.log(contacts[0]);
console.log(contacts.at(-1));
console.log(contacts.length);
console.log(contacts.join("-"));
