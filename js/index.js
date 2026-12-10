// *1*********************************************************************************************
// var name = window.prompt("name: ");
// var age = +window.prompt("age: ");
// console.log(
//   "Hello " +
//     name +
//     "! " +
//     "You are " +
//     age +
//     " years old and you were born around " +
//     (2026 - age),
// );
// *2*********************************************************************************************
// var egp = +window.prompt("egp: ");
// console.log(
//   egp +
//     " EGP = $" +
//     (egp / 47.22).toFixed(2) +
//     " USD, €" +
//     (egp / 54.35).toFixed(2) +
//     " EUR, £" +
//     (egp / 61.95).toFixed(2) +
//     " GBP",
// );
// *3*********************************************************************************************
// var num = +window.prompt("Enter a number");
// if (num % 2 === 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
// }
// *4*********************************************************************************************
// var hour = 14;
// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else {
//   console.log("Good evening!");
// }
// *5*********************************************************************************************
// var score1 = +window.prompt("Enter score1");
// var score2 = +window.prompt("Enter score2");
// var score3 = +window.prompt("Enter score3");

// var average = ((score1 + score2 + score3) / 3).toFixed(2);
// if (average >= 50) {
//   console.log("Average: " + average + ", Status: Pass");
// } else {
//   console.log("Average: " + average + ", Status: Fail");
// }
// *6*********************************************************************************************
// var num1 = +window.prompt("Enter number 1");
// var num2 = +window.prompt("Enter number 2");
// var operator = window.prompt("Enter an operator (+,-,*,/)");
// var result;
// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log(num1 + " + " + num2 + " = " + result);
//     break;
//   case "-":
//     result = num1 - num2;
//     console.log(num1 + " - " + num2 + " = " + result);
//     break;
//   case "*":
//     result = num1 * num2;
//     console.log(num1 + " * " + num2 + " = " + result);
//     break;
//   case "/":
//     result = num1 / num2;
//     console.log(num1 + " / " + num2 + " = " + result);
//     break;
// }
// *7*********************************************************************************************
// var num = +window.prompt("Enter a number");
// var result;
// var output = "";
// for (var i = 1; i <= 10; i++) {
//   result = num * i;
//   output += num + " x " + i + " = " + result + "\n";
// }
// console.log(output);
// *8*********************************************************************************************
// var x = "";
// for (i = 2; i <= 10; i += 2) {
//   x += i;
// }
// console.log(x);
// *9*********************************************************************************************
// var x = 1;
// for (i = 5; i >= 1; i--) {
//   x *= i;
// }
// console.log(x);
// *10*********************************************************************************************
// var i = 0;
// while (i * i < 50) {
//   i++;
// }
// console.log(i);
// *11*********************************************************************************************
// var num1 = +window.prompt("Enter num1 ");
// var num2 = +window.prompt("Enter num2 ");
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
// *12*********************************************************************************************
// var age = +window.prompt("Enter your age");
// var ticketStatus = window.prompt("Do you have a ticket");
// if (age >= 18 || ticketStatus === "yes") {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }
// *13*********************************************************************************************
// var num1 = +window.prompt("a");
// var num2 = +window.prompt("b");
// var num3 = +window.prompt("c");
// if (num1 > num2) {
//   if (num1 > num3) {
//     console.log("Largest number is: " + num1);
//   } else {
//     console.log("Largest number is: " + num3);
//   }
// } else if (num2 > num3) {
//   console.log("Largest number is: " + num2);
// } else {
//   console.log("Largest number is: " + num3);
// }
// *14*********************************************************************************************
// var hours = +window.prompt("hours: ");
// var rate = +window.prompt("rate: ");
// var regular;
// var overtime;
// var total;
// if (hours <= 40) {
//   regular = hours * rate;
//   overtime = 0;
// } else {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// }
// total = regular + overtime;
// console.log(
//   "Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total,
// );
// *15*********************************************************************************************
// var weight = +window.prompt("Weight: ");
// var height = +window.prompt("Height: ");
// var bmi = weight / (height * height);
// if (bmi < 18.5) {
//   console.log("BMI: " + bmi.toFixed(2) + " - Underweight");
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//   console.log("BMI: " + bmi.toFixed(2) + " - Normal weight");
// } else if (bmi >= 25 && bmi <= 29.9) {
//   console.log("BMI: " + bmi.toFixed(2) + " - Overweight");
// } else {
//   console.log("BMI: " + bmi.toFixed(2) + " - Obese");
// }
// *16*********************************************************************************************
// var amount = +window.prompt("Amount:...$");
// var tax = (amount * 10) / 100;
// var discount;
// if (amount > 100) {
//   discount = (amount * 5) / 100;
// } else {
//   discount = 0;
// }
// var final = amount + tax - discount;
// console.log(
//   "Subtotal: $" +
//     amount +
//     ", Tax: $" +
//     tax +
//     ", Discount: $" +
//     discount +
//     ", Final: $" +
//     final,
// );
// *17*********************************************************************************************
// var operation = +window.prompt("opertaion: ");

// switch (operation) {
//   case 1:
//     var amountCurrentBalance = +window.prompt("currentBalance: ");

//     console.log("Your balance is: $" + amountCurrentBalance);
//     break;
//   case 2:
//     var amount = +window.prompt("amount: ");
//     var amountCurrentBalance = +window.prompt("currentBalance: ");

//     console.log(
//       "Withdrew $" +
//         amount +
//         ". New balance: $" +
//         (amountCurrentBalance - amount),
//     );
//     break;
//   case 3:
//     var amount = +window.prompt("amount: ");
//     var amountCurrentBalance = +window.prompt("currentBalance: ");

//     console.log(
//       "Deposited $" +
//         amount +
//         ". New balance: $" +
//         (amountCurrentBalance + amount),
//     );
//     break;
// }
// *18*********************************************************************************************
// var number;
// var word = "";
// var output = "";
// for (i = 1; i <= 100; i++) {
//   number = i;
//   word = "";
//   if (i % 3 === 0 && i % 5 !== 0) {
//     word = "Fizz";
//     number = "";
//   } else if (i % 5 === 0 && i % 3 !== 0) {
//     word = "Buzz";
//     number = "";
//   } else if (i % 5 === 0 && i % 3 === 0) {
//     word = "FizzBuzz";
//     number = "";
//   }
//   output += word + String(number) + " ";
// }
// console.log(output);
// *19*********************************************************************************************
// var output = "";
// var rows = +window.prompt("Rows: ");
// for (i = 1; i <= rows; i++) {
//   for (j = 1; j <= i; j++) {
//     output += "*";
//   }
//   output += "\n";
// }
// console.log(output);
// *20*********************************************************************************************
// var num = window.prompt("Enter a number");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//   sum += +num[i];
// }
// console.log("Sum of digits: " + sum);
