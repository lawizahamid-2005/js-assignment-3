//////////////////////chapter 21/////////////////////

////////////////////string methods

// Question 1

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName + " " + lastName;
// document.writeln("Full Name: " + fullName);

// Question 2

// var mobileModel = prompt("Enter your favorite mobile phone model:");
// var lengthOfModel = mobileModel.length;
// document.writeln("Length of string: " + lengthOfModel);

// Question 3

// var country = "Pakistani";
// var indexPoint = country.indexOf("n");

// document.write("String: " + country + "<br>");
// document.write("Index of 'n': " + indexPoint);

// Question 4

// var text = "Hello World";
// var lastIndexPoint = text.lastIndexOf("l");

// document.write("String: " + text + "<br>");
// document.write("Last index of 'l': " + lastIndexPoint);

// Question 5

// var country = "Pakistani";
// var charAtIndex3 = country.charAt(3);

// document.write("String: " + country + "<br>");
// document.write("Character at index 3: " + charAtIndex3);

// Question 6

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// var fullName = firstName.concat(" ", lastName);
// document.writeln("Full Name: " + fullName);

// Question 7

// var city = "Hyderabad";
// var newCity = city.replace("Hyder", "Islam");
// document.write("City: " + city + "<br>");
// document.write("After replacement: " + newCity);

// Question 8

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var updatedMessage = message.replaceAll("and", "&");

// document.write("Original Message: " + message + "<br><br>");
// document.write("After replacement: " + updatedMessage);

// Question 9

// var strValue = "472";
// var numValue = Number(strValue);

// document.write("Value: " + strValue + "<br>");
// document.write("Type: " + typeof(strValue) + "<br>");
    
// document.write("Value: " + numValue + "<br>");
// document.write("Type: " + typeof(numValue));


// Question 10

// var userInput = prompt("Enter a string:");
// var upperCaseInput = userInput.toUpperCase();
// document.write("User input: " + userInput + "<br>");
// document.write("Upper case: " + upperCaseInput);

// Question 11

// var userInput = prompt("Enter text for title case (e.g. javascript):");
// var titleCase = userInput.slice(0,1).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCase);

// Question 12

// var num = 35.36;
// var numStr = num.toString();
// var result = numStr.replace(".", "");

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

// Question 13

// var username = prompt("Enter a username:");
// var isValid = true;
// var invalidChars = ["@", ".", ",", "!"];

// for (var i = 0; i < invalidChars.length; i++) {
//     if (username.includes(invalidChars[i])) {
//         isValid = false;
//         break;
//     }
// }

// if (isValid) {
//     document.write("Username is valid.");
// } else {
//     document.write("Username is invalid. Please avoid using @, ., ,, ! characters.");
// }

// Question 14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order, sir/ma'am?");

// var searchItem = userInput.toLowerCase();
// var found = false;
// var indexNum;

// for (var i = 0; i < A.length; i++) {
//     if (A[i] === searchItem) {
//         found = true;
//         indexNum = i;
//         break;
//     }
// }

// if (found) {
//     document.write(userInput + " is <b>available</b> at index " + indexNum + " in our bakery.");
// } else {
//     document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery.");
// }

// Question 15

// var  password = prompt("Enter your password:");
// var hasAlpha = false;
// var hasNum = false;

// var firstChar = password.charCodeAt(0);

// if (password.length < 6) {
//     alert("Password must be at least 6 characters long. Please enter a valid password.");
// } else if (firstChar >= 48 && firstChar <= 57) {
//     alert("Password cannot begin with a number. Please enter a valid password.");
// } else {
//     for (var i = 0; i < password.length; i++) {
//         var code = password.charCodeAt(i);
//         if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//             hasAlpha = true;
//         } else if (code >= 48 && code <= 57) {
//             hasNum = true;
//         }
//     }

//     if (hasAlpha && hasNum) {
//         alert("Password is valid!");
//     } else {
//         alert("Password must contain both alphabets and numbers.");
//     }
// }


// Question 16

// var university = "University of Karachi";
// var chars = university.split("");

// document.write("University: " + university + "<br><br>");
// for (var i = 0; i < chars.length; i++) {
//     document.write(chars[i] + "<br>");
// }

// Question 17

// var userInput = prompt("Enter a string:");
// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("User input: " + userInput + "<br>");
// document.write("Last character: " + lastChar);


// Question 18

// var text = "The quick brown fox jumps over the lazy dog.";
// var count = (text.match(/the/gi) || []).length;

// document.write("Text: " + text + "<br><br>");
// document.write("Number of occurrences of 'the': " + count);


/**********************chapter 26-30**********************/

//****************math methods******************//

// Question 1

// var num = parseFloat(prompt("Enter a positive number:"));
// if (num > 0) {
//     document.write("Number: " + num + "<br>");
//     document.write("Round off value: " + Math.round(num) + "<br>");
//     document.write("Floor value: " + Math.floor(num) + "<br>");
//     document.write("Ceil value: " + Math.ceil(num));
// } else {
//     alert("Please enter a positive number.");
// }

// Question 2

// var num = parseFloat(prompt("Enter a negative number:"));
// if (num < 0) {
//     document.write("Number: " + num + "<br>");
//     document.write("Round off value: " + Math.round(num) + "<br>");
//     document.write("Floor value: " + Math.floor(num) + "<br>");
//     document.write("Ceil value: " + Math.ceil(num));
// } else {
//     alert("Please enter a negative number.");
// }

// Question 3

// var num = parseFloat(prompt("Enter a number:"));
// var absValue = Math.abs(num);
// document.write("The absolute value of " + num + " is " + absValue);

// Question 4

// var randomNum = Math.random();
// var diceValue = Math.floor(randomNum * 6) + 1;
// document.write("Random dice value: " + diceValue);

// Question 5

// var randomNum = Math.random();
// var coinValue = Math.floor(randomNum * 2) + 1;
// var result = (coinValue === 1) ? "Heads" : "Tails";
// document.write("Random coin value: " + result);

// Question 6

// var randomNum = Math.random();
// var num = Math.floor(randomNum * 100) + 1;
// document.write("Random number between 1 and 100: " + num);

// Question 7

// var userWeight = prompt("Enter your weight in kilograms:");
// var weightNum = parseFloat(userWeight);
// if (!isNaN(weightNum)) {
//     document.write("The weight of user is " + weightNum + " kilograms");
// } else {
//     alert("Please enter a valid weight.");
// }

// Question 8

// var secretNum = Math.floor(Math.random() * 10) + 1;
// var userGuess = parseInt(prompt("Guess the secret number between 1 and 10:"))
// if (userGuess === secretNum) {
//     document.write("Congratulations! You guessed the secret number " + secretNum);
// } else {
//     document.write("Sorry, the secret number was " + secretNum + ". Try again!");
// }

// ***********************chapter 31-34**********************/

// ****************date methods******************//

// Question 1

// var currentDate = new Date();
// document.write("Current date and time: " + currentDate);


// Question 2

// var currentDate = new Date();
// var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// var currentMonth = monthNames[currentDate.getMonth()];
// document.write("Current month: " + currentMonth);

// Question 3

// var currentDate = new Date();
// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var currentDay = dayNames[currentDate.getDay()];
// document.write("Today is: " + currentDay);

// Question 4

// var currentDate = new Date();
// var dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// var currentDay = dayNames[currentDate.getDay()];
// if (currentDay === "Sat" || currentDay === "Sun") {
//     document.write("It's a fun day!");
// } else {
//     document.write("It's a working day.");
// }

// Question 5

// var currentDate = new Date();
// var currentDateNum = currentDate.getDate();
// if (currentDateNum < 16) {
//     document.write("First fifteen days of the month");
// } else {
//     document.write("Last days of the month");
// }

// Question 6

// var currentDate = new Date();
// var currentTime = currentDate.getTime();
// var minutesSinceEpoch = Math.floor(currentTime / (1000 * 60));
// document.write("Current date: " + currentDate + "<br>");
// document.write("Elapsed milliseconds since January 1, 1970: " + currentTime + "<br>");
// document.write("Elapsed minutes since January 1, 1970: " + minutesSinceEpoch);

// Question 7

// var currentDate = new Date();
// var currentHour = currentDate.getHours();
// if (currentHour < 12) {
//     document.write("It's AM");
// } else {
//     document.write("It's PM");
// }

// 

//question 8

// var laterDate = new Date(2020, 11, 31);
// document.write("Later date: " + laterDate);

//question 9


// let ramdanStart=new Date(2026,1,18);
// let currentDate=new Date();
// let days=Math.round((currentDate-ramdanStart)/1000/60/60/24);

// document.write(days + " days have passed since 1st ramadan");

//question 10

//  let refDate = new Date("Dec 05, 2015 22:50:16");
// let start2015 = new Date("Jan 01, 2015");
// let result = (refDate - start2015) / 1000;

// document.write("On reference date " + refDate + ", \n" + result + " seconds had passed since beginning of 2015");


//question 11

// var currentDate = new Date();
// var currentTime = currentDate.getTime();
// var pastTime = currentTime - (1000 * 60 * 60 * 24 * 365 * 30);
// var pastDate = new Date(pastTime);
// document.write("Current date: " + currentDate + "<br>");
// document.write("30 years ago, it was: " + pastDate);

//question 12

// var currentDate = new Date();
// var currentTime = currentDate.getTime();
// var futureTime = currentTime + (1000 * 60 * 60 * 24 * 365 * 30);
// var futureDate = new Date(futureTime);
// document.write("Current date: " + currentDate + "<br>");
// document.write("In 30 years, it will be: " + futureDate);


//question 13

// let age = prompt("Enter your age");
// let currentYear = new Date().getFullYear();
// let birthYear = currentYear - age;

// document.write("Your age is: " + age + "<br>");
// document.write("Your birth year is: " + birthYear);

//question 14

// let customerName = "ABC Customer";
// let currentMonth = "February";
// let units = 410;
// let chargesPerUnit = 16;
// let netAmount = units * chargesPerUnit;
// let latePaymentSurcharge = 350;
// let grossAmount = netAmount + latePaymentSurcharge;

// document.write("<h1>K-Electric Bill</h1>");
// document.write("Customer Name: <b>" + customerName + "</b><br>");
// document.write("Month: <b>" + currentMonth + "</b><br>");
// document.write("Number of units: <b>" + units + "</b><br>");
// document.write("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");
// document.write("Net Amount Payable (within Due Date): <b>" +netAmount +"</b><br>");
// document.write("Late payment surcharge: <b>" +latePaymentSurcharge +"</b><br>");
// document.write("Gross Amount Payable (after Due Date): <b>" +grossAmount + "</b>");


// ***********************chapter 35-38**********************/

// ****************function******************//

// Question 1

// function displayDateTime() {
//   let now = new Date();
//   return now;
// }
//   document.write(displayDateTime());




// question 2

// function greetUser(firstName, lastName) {
//   return "Hello, " + firstName + " " + lastName + "!";
// }
// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");
// document.write(greetUser(firstName, lastName));


// question 3

// function addNumbers() {
//   var num1 = Number(prompt("Enter first number:"));
//   var num2 = Number(prompt("Enter second number:"));
//   var sum = num1 + num2;
//   document.write("The sum is: " + sum);
// }

//  question 4
//  function calculator(num1, num2, operator) {
//     var result;
//     switch (operator) {
//         case "+":
//             result = num1 + num2;
//             break; 
//         case "-":
//             result = num1 - num2;
//             break; 
//        case "*":
//            result = num1 * num2;
//            break;
//       case "/": 
//            result = num1 / num2;
//            break;
//     }
//     return result;
// }
// document.write("Result: " + calculator(10, 5, "+") + "<br>");
// document.write("Result: " + calculator(10, 5, "-") + "<br>");
// document.write("Result: " + calculator(10, 5, "*") + "<br>");
// document.write("Result: " + calculator(10, 5, "/") + "<br>");

// question 5

// function square(num) {
//     return num * num;
// }
// document.write("Square of 5 is: " + square(5));


// question 6

// function factorial(n) {
//     if (n === 0 || n === 1) {
//         return 1;
//     }
    
//     var result = 1;
//     for (var i = n; i >= 1; i--) {
//         result = result * i;
//     }
//     return result;
// }

// document.write("Factorial of 5 is: " + factorial(5) + "<br>");

// question 7

// function count(start, end) {
//   for (var i = start; i <= end; i++) {
//     document.write(i + "<br>");
//   }
// }
// count(1, 10);

// question 8

// function calculateHypotenuse(base, perpendicular){

// function calculateSquare(num) {
//   return num*num;
// }
// let baseSquare = calculateSquare(base);
//     let perpendicularSquare = calculateSquare(perpendicular);
//     let sum = baseSquare + perpendicularSquare;

//     let hypotenuse = Math.sqrt(sum);
//       return hypotenuse;



// }

// let result = calculateHypotenuse(3, 4);
// document.write("Hypotenuse: " + result);


// question 9

// function calculateArea(w,h){
//   return w*h
// }
// let area1=calculateArea(5,4)
// console.log(area1);


// let width=5;
// let height=7;

// function calculateArea (w,h){
//  return w*h
// }

// console.log(calculateArea(width,height));



// question 10

// function isPalindrome (str){
//   let lowerStr=str.toLowerCase();
//   let reversedStr=lowerStr.split('').reverse().join('')

//   // condition

//   if (lowerStr === reversedStr ){
//   return true;
//   }else {
//     return false;
//   }
// }

// console.log(isPalindrome("madam"));
// console.log(isPalindrome("racecar"));
// console.log(isPalindrome("hello"));
  

// question 11

// function toTitleCase(str){

// let words=str.split(' ')

// for (let i=0 ; i < words.length ; i++){
//   words[i]=words[i][0].toUpperCase() +  words[i].substring(1).toLowerCase()
// }

// return words.join(' ')

// }


// let example = 'the quick brown fox';

// console.log(toTitleCase(example));

 
// question 12

// function longestWord (str){
// let words=str.split(' '); 

// let longest="";

// for (let i=0; i < words.length ; i++ ){
//   if (words[i].length>longest.length){
//         longest=words[i]
//   }
 
// }
// return longest;

// }
// let example = 'Web Development Tutorial';
// console.log(longestWord(example));


// question 13

//  function countLetter(str, letter){
// let count=0;

// for(let i=0 ; i<str.length ; i++){
//     if( str[i] === letter){
//       count++
//     }
// }
// return count

// }

// console.log(countLetter('JSResourceS.com','o'));

// question 14

// function calcCircumference(radius){
//   let circumference = 2*Math.PI*radius;
//   return circumference
  
// }

// console.log(calcCircumference(7));


// function calcArea(radius){
//   let area = Math.PI*radius*radius;
//   return area
  
// }

// console.log(calcArea(7));

// ***********************chapter 38-42**********************/

// ****************functions,switch statements, while .... ,do-while loops******************//

// Question 1

// function power(a,b){
//     return Math.pow(a,b)
// }

// console.log(power(2,5));


// Question 2

// function isleapYear(year){
// if ((year % 4 === 0 & year % 100!==0) || (year % 400 === 0)){
// return true ;
// }else {
//     return false;
// }
// }
// console.log(isleapYear(2012));
// console.log(isleapYear(2024));
// console.log(isleapYear(2018));
// console.log(isleapYear(2027));

// Question 3

// function calculateS(a,b,c){
//     return (a+b+c)/2
// }

// function calculateArea(a,b,c){
// let S=calculateS(a,b,c);
// let area = Math.sqrt(S * (S - a) * (S - b) * (S - c));
// return area
// }


// console.log(calculateArea(3,4,5));

// Question 4

// function getAverage(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3;
// }

// function getPercentage(totalMarks, maxMarks) {
//     return (totalMarks / maxMarks) * 100;
// }

// function mainFunction(s1, s2, s3) {
//     var avg = getAverage(s1, s2, s3);
//     var per = getPercentage(s1 + s2 + s3, 300);
    
//     console.log("Average: " + avg.toFixed(2));
//     console.log("Percentage: " + per.toFixed(2) + "%");
// }

// mainFunction(80, 75, 90);

// Question 5

// function customIndexOf(str, char) {
//     for (var i = 0; i < str.length; i++) {
//         if (str[i] === char) {
//             return i; 
//         }
//     }
//     return -1;
// }

// console.log(customIndexOf("hello", "e")); 

// Question 6

// function removeVowels(sentence) {
//     var result = "";
//     var vowels = "aeiouAEIOU";
    
//     for (var i = 0; i < sentence.length; i++) {
//         if (vowels.indexOf(sentence[i]) === -1) {
//             result += sentence[i]; 
//         }
//     }
//     return result;
// }

// console.log(removeVowels("Hello World"));

// Question 7

// function countSuccessiveVowels(text) {
//     var count = 0;
//     for (var i = 0; i < text.length - 1; i++) {
//         var char1 = text[i].toLowerCase();
//         var char2 = text[i + 1].toLowerCase();
        
//         if (isVowel(char1) && isVowel(char2)) {
//             count++;
//         }
//     }
//     return count;
// }

// function isVowel(ch) {
//     switch (ch) {
//         case 'a': case 'e': case 'i': case 'o': case 'u':
//             return true;
//         default:
//             return false;
//     }
// }

// console.log(countSuccessiveVowels("Peeing in the ocean"));

// Question 8

// function toMeters(km) { return km * 1000; }
// function toFeet(km) { return km * 3280.84; }
// function toInches(km) { return km * 39370.1; }
// function toCentimeters(km) { return km * 100000; }

// let distanceKm = parseFloat(prompt("Enter distance in km:"));

// console.log(`Meters: ${toMeters(distanceKm)}`);
// console.log(`Feet: ${toFeet(distanceKm)}`);
// console.log(`Inches: ${toInches(distanceKm)}`);
// console.log(`Centimeters: ${toCentimeters(distanceKm)}`);

// Question 9

// let hoursWorked = parseInt(prompt("Enter total hours worked:"));
// let overtimeRate = 12.00;
// let overtimePay = 0;

// if (hoursWorked > 40) {
//     let overtimeHours = hoursWorked - 40;
//     overtimePay = overtimeHours * overtimeRate;
// }

// console.log(`Total Overtime Pay: Rs. ${overtimePay.toFixed(2)}`);

// Question 10

//   let amount = parseInt(prompt("Enter amount to withdraw:"));

// let hundreds = Math.floor(amount / 100);
// amount %= 100;

// let fifties = Math.floor(amount / 50);
// amount %= 50;

// let tens = Math.floor(amount / 10);

// console.log(`You will have ${hundreds} hundred notes, ${fifties} fifty notes, and ${tens} ten notes.`);
