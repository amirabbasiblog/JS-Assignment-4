// JS Assigment 4 (Chap 17 - 20)

// Ans # 1

// var arr = []
// var arrOfarray = [
//     [], []
// ]

// Ans # 2

// var arr = [
//     [0, 1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ]

// document.writeln (
//     arr[0].join(" ") + "<br>" +
//     arr[1].join(" ") + "<br>" +
//     arr[2].join(" ")
// )

// Ans # 3 

// for (var i = 1; i <= 10; i++) {
//     document.writeln(i + "<br>")
// }

// Ans # 4

// var tableNum = +prompt("Enter a table number")
// var tableLength = +prompt("Enter a table length")

// document.writeln(
//     "Table Number: " + tableNum + "<br>" +
//     "Table Length: " + tableLength + "<br> <br>"
// )

// for (var i = 1; i <= tableLength; i++) {
//     document.writeln(
//         tableNum + " x " + i + " = " + (i*tableNum) + "<br>"
//     )
// }

// Ans # 5

// var fruits = [`apple`, `banana`, `mango`, `orange`, `strawberry`]

// for (var i = 0; i < fruits.length; i++) {
//     document.writeln(fruits[i] + "<br>");
// }

// document.writeln("<br>")

// for (var i = 0; i < fruits.length; i++) {
//     document.writeln(
//         "Element at " + i + " is " + fruits[i] + "<br>"
//     )
// }

// Ans # 6 (a)

// for (var i = 1; i <= 15; i++) {
//     document.writeln(i)
// }

// Ans # 6 (b)

// for (var i = 10; i >= 1; i--) {
//     document.writeln(i)
// }

// Ans # 6 (c)

// document.writeln("Even: ")

// for (var i = 0; i <= 20; i++) {
//     if (i % 2 == 0) {
//         document.writeln(i)
//     }
// }

// Ans # 6 (d)

// document.writeln("Odd: ")

// for (var i = 1; i <= 20; i++) {
//     if (i % 2 == 1) {
//         document.writeln(i)
//     }
// }

// Ans # 6 (e)

// document.writeln("Series: ")

// for (var i = 1; i <= 20; i++) {
//     if (i % 2 == 0) {
//         document.writeln(i + "k,")
//     }
// }

// Ans # 7

// var a = ["cake", "apple pie", "cookie", "chips", "patties"]
// var user = prompt("What do you want to order sir/mam?")
// var b = false

// for (var i = 0; i < a.length; i++) {
//     if (user == a[i]) {
//         b = true
//         document.writeln(user + " is available at index " + i + " in our bakery")
//     }
// }

// if (b == false) {
//         document.writeln("we are sorry. " + user + " is not availabe our bakery" )
// }

// Ans # 8

// var a = [24, 53, 78, 91, 12]
// var b = a[0];

// for (var i = 1; i < a.length; i++) {
//     if (a[i] > b) {
//         b = a[i];
//     }
// }

// document.writeln(
//     "Array items: " + a + "<br>" +
//     "The largest number is " + b
// )



// Ans # 9

// var a = [24, 53, 78, 91, 12];
// var b = a[0];

// for (var i = 1; i < a.length; i++) {
//     if (a[i] < b) {
//         b = a[i]
//     }
// }

// document.writeln(
//     "Array items: " + a + "<br>" +
//     "The smallest number is " + b
// )

// Ans # 10

// for (var i = 0; i <= 100; i = i + 5) {
//     document.writeln(i)
// }