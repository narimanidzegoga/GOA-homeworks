// 1. 
//  გამოიყენე while.
//  დაბეჭდე რიცხვები 1-დან 10-ის ჩათვლით.

// let i = 1
// while(i <= 10){
//     console.log(i)
//     i++
// }

// 2. დაბეჭდე ყველა ლუწი რიცხვი 2-დან 20-მდე. გამოიყენე while.
// let i = 2
// while(i <= 20){
//     console.log(i)
//     i = i + 2
// }
// 3. შექმენი ცვლადი num = 10. დაბეჭდე რიცხვები 10-დან 1-მდე.
// num = 10
// while(num < 0){
//     console.log(i)
//     num--
// }
// 4. შექმენი ცვლადი sum = 0. იპოვე რიცხვების ჯამი 1-დან 50-მდე.
// let sum = 0
// let i = 0
// while(i <= 50){
//     sum = sum + i
//     i++
// }

// 5. დაბეჭდე 1-დან 100-მდე ყველა რიცხვი, რომელიც 5-ზე უნაშთოდ იყოფა.
// let i = 1
// while(i <= 100){
//     if(i % 5 == 0){
//         console.log(i)
//     }
//     i++
// }

// 6. გამოიყენე do while. დაბეჭდე ყველა რიცხვი 1-დან 15-მდე.
// let i = 0
// do {
//     i++
//     console.log(i)
// } while (i < 15)


// 7. იპოვე 1-დან 20-მდე არსებული ყველა ლუწი რიცხვის ჯამი.
// total = 0
// let i = 0
// while(i <= 20){
//     total = total + i
//     i = i + 2

// }
// console.log(total)

// 8. დაბეჭდე რიცხვები 20-დან 1-მდე.
// let i = 20
// while(i >= 1){
//     console.log(i)
//     i--
// }

// 9. 
//  შექმენი ცვლადი num = 3.
// ყოველ გამეორებაზე დაამატე 3.
//  დაბეჭდე რიცხვები 3-დან 30-მდე.
// let num = 3
// while(num <= 30){
//     console.log(num)
//     num = num + 3
// }
// 10. 
// შექმენი ცვლადი num = 1.
// გამოიყენე do while.
// ციკლში შეამოწმე, იყოფა თუ არა რიცხვი 7-ზე.
// დაბეჭდე შესაბამისი შეტყობინება.
// num = 1
// do{
//     if (num % 7 == 0){
//         console.log("იყოფა 7-ზე")
//     }
//     else{
//         console.log("არ იყოფა 7-ზე")
//     }
//     num++
// } while(num <= 20)


// 11. 

//  შექმენი მასივი:
// let numbers = [10, 20, 30, 40, 50];
// while ციკლით გადაუარე მასივს.
// დაბეჭდე ყველა ელემენტი.

// let numbers = [10, 20, 30, 40, 50]
// let i = 0
// while (i < numbers.length){
//     console.log(numbers[i])
//     i++
// }

// 12.
//  შექმენი მასივი:
// let numbers = [3, 8, 12, 5, 17, 20, 9];
// გადაუარე მასივს while-ით.
// დაბეჭდე მხოლოდ ლუწი რიცხვები.

// let numbers = [3, 8, 12, 5, 17, 20, 9]
// let i = 0
// while(i < numbers.length){
//     if(numbers[i] % 2 == 0){
//         console.log(numbers[i])
//     }
//     i++
// }

// 13. 
// შექმენი მასივი:
// let numbers = [4, 15, 7, 22, 9, 30, 2];
// დაბეჭდე მხოლოდ ის რიცხვები, რომლებიც 10-ზე მეტია.

// let numbers = [4, 15, 7, 22, 9, 30, 2]
// let i = 0
// while (i < numbers.length){
//     if(numbers[i] > 10){
//         console.log(numbers[i])
//     }
//     i++
// }

// 14. 
// შექმენი მასივი:
// let numbers = [-5, 10, -2, 7, 0, 15, -8];
//  დაითვალე რამდენი დადებითი რიცხვია მასივში.
//  ბოლოს დაბეჭდე რაოდენობა.
// let numbers = [-5, 10, -2, 7, 0, 15, -8]
// let positive = 0
// let negative = 0
// let zero = 0
// let i = 0
// while (i < numbers.length){
//     if (numbers[i] > 0){
//         positive++
//     }
//     else if(numbers[i] < 0){
//         negative++
//     }
//     else{
//         zero++
//     }
//     i++
// }
// console.log(`დადებითი რიცხვების რაოდენობა:${positive}`)
// console.log(`უარყოფითი რიცხვების რაოდენობა:${negative}`)
// console.log(`ნულები:${zero}`)

// 15. 
// შექმენი მასივი:
// let numbers = [2, 8, 12, 5, 19, 30];
// შეამოწმე, არის თუ არა მასივში რიცხვი 5.
// თუ იპოვი, დაბეჭდე "ვიპოვე!".
// let numbers = [2, 8, 12, 5, 19, 30]
// let i = 0
// while(i < numbers.length){
//     if(numbers[i] == 5){
//         console.log("ვიპოვე!")
//     }
//     i++
// }

// 16. შექმენი მასივი:
// let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"];
// do while ციკლით დაბეჭდე ყველა ხილი.
// let fruits = ["ვაშლი", "ბანანი", "მსხალი", "ატამი"]
// do{
//     console.log(fruits[i])
//     i++
// } while (i < fruits.length)

// 17. 
// შექმენი მასივი:
// let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"];
// შეამოწმე, არის თუ არა მასივში სახელი "ანა".
// თუ იპოვი, დაბეჭდე "სახელი არსებობს".
// let names = ["ნიკა", "გიორგი", "ანა", "მარიამი"]
// let i = 0
// while(i < names.length){
//     if(names(i) == "ანა"){
//         console.log("სახელი არსებობს")
//     }
//     i++
// }

// 18. 
// შექმენი მასივი:
// let numbers = [45, 120, 80, 250, 60, 300];
// დაბეჭდე მხოლოდ 100-ზე დიდი რიცხვები.
// let numbers = [45, 120, 80, 250, 60, 300]
// let i = 0
// while(i < numbers.length){
//     if(numbers[i] > 100){
//         console.log(numbers[i])
//     }
//     i++
// }



// 19. 
// შექმენი მასივი:
// let numbers = [-3, 5, -8, 10, -2, 7];
// დაითვალე რამდენი უარყოფითი რიცხვია მასივში.
// let numbers = [-3, 5, -8, 10, -2, 7]
// let i = 0
// let negatives = 0
// while(i < numbers.length){
//     if(numbers[i] < 0){
//         negatives++
//     }
//     i++
// }


// 20. 
// შექმენი მასივი:
// let colors = ["red", "blue", "green", "yellow"];
// შეამოწმე, არის თუ არა "green" მასივში.
// თუ არსებობს, დაბეჭდე "Green არსებობს მასივში".
// სხვა შემთხვევაში დაბეჭდე "Green ვერ მოიძებნა".

let colors = ["red", "blue", "green", "yellow"]
let i = 0
while(i < colors.length){
    if(colors[i] == "green"){
        console.log("Green არსებობს მასივში")
    }
    else{
        console.log("Green ვერ მოიძებნა")
    }
}
