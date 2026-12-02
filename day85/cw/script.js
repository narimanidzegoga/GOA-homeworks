// 1) დაბეჭდედე ყველა ლური რიცხვი 2 დან 20მდე გამოიყენე while
// let i = 2
// while(i < 20){
//     i = i +2;
//     console.log(i)
// }

// 2) იპოვე 1 დან  100მდე კენტრი რიცხვების ჯამი, გამოიყენე do while
// let count = 1
// let i = 1
// while (i < 100){
//     count = count + i
//     i = i + 2
// }

// 3) მოცემულია მასივი let numbers = [4, 15, 7, 22, 9, 30, 2];
//  დაბეჭდე მხოლოდ ის რიცხვები რომლებიც 10-ზე მეტია, გამოიყენე while და for ორივე.
// let numbers = [4, 15, 7, 22, 9, 30, 2]
// let i = 0
// while (i < numbers.length){
//     if (numbers[i] > 10){
//         console.log(numbers[i])
//     }
//     i = i + 1
// }

// 4) მოცემულია მასივი let numbers = [10, 20, 30, 40, 50];
//  იპოვე მასივში რიცხვების საშუალო არითმეტიკული, ანუ რიცხვების ჯამი გაყავი რიცხვების რაოდენობაზე, გამოიყენე while და do while

// let numbers = [10, 20, 30, 40, 50]
// let numlength = numbers.length
// let total = 0
// let i = 0
// while (i < numlength){
//     total = numbers[i]
//     i = i + 1
// }
// let average = total / numlength



// 5) მოცემულია მასივი let numbers = [12, 45, 7, 89, 23, 56];
//  იპოვე მასივში ყველაზე დიდი რიცხვი, გამოიყენე while
// let numbers = [12, 45, 7, 89, 23, 56]
// let i = 0
// let biggest = numbers[0]
// while (i < numbers.length){
//     if (numbers[i] > biggest){
//         biggest = numbers[i]
//     }
//     i++
// }

// 6) მოცემულია სია let numbers = [5, 2, 5, 8, 1, 5, 9, 5]; დაითვალე რამდენჯერ გხვდება რიცხვი 5, გამოიყენე while

let numbers = [5, 2, 5, 8, 1, 5, 9, 5]
let count = 0
let i = 0
while(i < numbers.length){
    if (numbers[i] == 5){
        count = count + 1
    }
    i++
}