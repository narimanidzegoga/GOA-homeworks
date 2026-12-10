// 1)შექმენი product ობიექტი.
// დაამატე:
//  name
//  price
//  quantity
// გაზარდე რაოდენობა 10-ით.
// შეამცირე ფასი 20-ით.
// გამოიტანე საბოლოო მონაცემები.
const product = {
    name:"bread",
    price:30,
    quantity:10
}
product.quantity = product.quantity + 10
product.price = product.price - 20
console.log(product)


// 2)შექმენი user ობიექტი.
// დაამატე:
//  username
//  email
//  age
//  isOnline
// შეცვალე isOnline მნიშვნელობა.
// დაამატე country property.
const user = {
    username:"goga2010",
    email:"goga2010@gmail.com",
    age:16,
    isonline:false
}
user.isonline = true
user.country = "georgia"


// 3)შექმენი pet ობიექტი.
// დაამატე:
//  name
//  type
//  age
//  color
// შეცვალე ცხოველის ასაკი.
// წაშალე color property.
const pet = {
    name:"max",
    type:"german shepherd",
    age:10,
    color:"black"
}
pet.age = 14
delete pet.color
// 4)შექმენი student ობიექტი შემდეგი თვისებებით:
//  name
//  age
//  grade
// შექმენი მეთოდი getInfo(), რომელიც this-ის გამოყენებით დააბრუნებს წინადადებას:
// "My name is Giorgi, I am 16 years old and I study in grade 10."

const student = {
  name: "Giorgi",
  age: 16,
  grade: 10,
  getInfo() {
    return `My name is ${this.name}, I am ${this.age} years old and I study in grade ${this.grade}.`
  },
}

console.log(student.getInfo())

// 5)შექმენი car ობიექტი:
//  brand
//  model
//  year
//  color
// შექმენი მეთოდი getCarInfo(), რომელიც გამოიტანს მანქანის სრულ ინფორმაციას this-ის გამოყენებით.

const car = {
  brand: "hyundai",
  model: "elantra",
  year: 2017,
  color: "gray",
  getcarinfo: function() {
    return `${this.year} ${this.brand} ${this.model}, color: ${this.color}.`
  },
}

console.log(car.getcarinfo);

// 6)შექმენი phone ობიექტი:
//  brand
//  model
//  price
// შექმენი მეთოდი getPrice(), რომელიც დააბრუნებს ტელეფონის ფასს.
// შექმენი მეთოდი increasePrice(), რომელიც ტელეფონის ფასს 100-ით გაზრდის.
const phone = {
  brand: "samsung",
  model: "S26",
  price: 2500,
  getPrice: function() {
    return this.price
  },
  increasePrice: function() {
    this.price = this.price + 100;
  },
}


// 7) შექმენი player ობიექტი:
//  name
//  team
//  goals
//  assists
// შექმენი მეთოდი getStats(), რომელიც გამოიტანს ფეხბურთელის სახელს, გუნდს, გოლებისა და ასისტების რაოდენობას.
const player = {
  name: "lionel messi",
  team: "FC barcelona",
  goals: 670,
  assists: 300,
  getStats: function() {
    return `${this.name} ${this.team} goals: ${this.goals} assists: ${this.assists}`;
  },
}

console.log(player.getStats())


// 8) შექმენი bankAccount ობიექტი:
//  owner
//  balance
// შექმენი ორი მეთოდი:
//  deposit(amount) – ანგარიშზე დაამატოს მიღებული თანხა.
//  withdraw(amount) – ანგარიშს გამოაკლოს მიღებული თანხა.
// ორივე მეთოდში გამოიყენე this.balance.

const bankAccount = {
  owner: "Giorgi",
  balance: 500,
  deposit(amount) {
    this.balance += amount;
  },
  withdraw(amount) {
    this.balance -= amount;
  },
}

bankAccount.deposit(100)
console.log(bankAccount.balance)

bankAccount.withdraw(200)
console.log(bankAccount.balance)

// 9) შექმენი book ობიექტი:
//  title
//  author
//  pages
//  currentPage
// შექმენი მეთოდი readPages(number), რომელიც currentPage-ს გაზრდის მიღებული რიცხვით.

// შექმენი მეთოდი getProgress(), რომელიც გამოიტანს წაკითხული გვერდების რაოდენობას.
const book = {
  title: "The Stranger",
  author: "Albert Camus",
  pages: 123,
  currentPage: 100,
  readpages: function(number) {
    this.currentPage += number
  },
  getprogress : function() {
    return this.currentPage
  },
}



// 10) შექმენი product ობიექტი:
//  name
//  price
//  quantity
// შექმენი მეთოდი sell(amount), რომელიც გაყიდული პროდუქციის რაოდენობას გამოაკლებს მარაგს.

// შექმენი მეთოდი getTotalPrice(), რომელიც დააბრუნებს დარჩენილი პროდუქციის საერთო ღირებულებას.
const product = {
    name:"coca cola",
    price:10,
    quantity:15,
    sell: function(amount){
        this.quantity = this.quantity - amount
    },
    gettotalprice: function(){
        return this.quantity * this.price
    }
}
