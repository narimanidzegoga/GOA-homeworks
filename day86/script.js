// 1) შექმენი student ობიექტი.
// დაამატე თვისებები:
// name
// age
// grade
// city
// კონსოლში გამოიტანე მოსწავლის სახელი და ასაკი.
const student = {
    name:"goga",
    age:16,
    grade:10,
    city:"dusheti",
}
console.log(student.name)
console.log(student.age)
// 2) შექმენი phone ობიექტი.
// დაამატე:
// brand
// model
// price
// storage
// შეცვალე ტელეფონის ფასი.
// დაამატე ახალი property – isNew
const phone = {
    brand:"samsung",
    model:"S26U",
    price:3000,
    storage:256,
}
phone.price = 2800
phone.isnew = true


// 3) შექმენი person ობიექტი:
// firstName
// lastName
// age
// city
// შექმენი წინადადება შემდეგი ფორმატით:

// "My name is Nika, I am 20 years old and I live in Tbilisi."

person = {
    firstname:"Nika",
    lastname:"nishnianidze",
    age:20,
    city:"tbilisi"
}
sentence = `My name is ${person.firstname}, I am ${person.age} years old and i live in ${person.city}`

// 4) შექმენი school ობიექტი, რომელსაც ექნება:
// name
// students
// teachers
// city
// შეცვალე მოსწავლეების რაოდენობა და დაამატე ახალი property – foundedYear.

const school = {
    name:"school N1",
    students:100,
    teachers:20,
    city:"dusheti"
}
school.students = 120
school.foundedyear = 2005
