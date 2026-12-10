// მოცემულია რიცხვების მასივი:
// let numbers = [12, 5, 87, 34, 21, 90, 43, 8, 56, 17];

// დავალებები:
// იპოვე მასივში ყველაზე დიდი რიცხვი.
// იპოვე ყველაზე პატარა რიცხვი.
// დაითვალე რამდენი რიცხვია 20-ზე მეტი.
// იპოვე ყველა ლუწი რიცხვის ჯამი.
// გამოიტანე იმ რიცხვების რაოდენობა, რომლებიც 10-სა და 50-ს შორისაა.


let numbers = [12, 5, 87, 34, 21, 90, 43, 8, 56, 17]
let biggest = numbers[0]
let smallest = numbers[0]
let moreThan20 = 0
let evenTotal = 0

let i = 0
while (i < numbers.length) {
    if (numbers[i] > biggest) {
        biggest = numbers[i]
    }
    i++
}
i = 0
while (i < numbers.length) {
    if (numbers[i] < smallest) {
        smallest = numbers[i]
    }
    i++
}
i = 0
while (i < numbers.length) {
    if (numbers[i] > 20) {
        moreThan20++
    }
    i++
}
i = 0
while (i < numbers.length) {
    if (numbers[i] % 2 === 0) {
        evenTotal += numbers[i]
    }
    i++
}
