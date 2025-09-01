// CHAPTER NO 01

// QNO 01
var num1 = 3;
var num2 = 5;
var sum = 3 + 5;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br>"  );

// QNO 02
var num1 = 3;
var num2 = 5;
var sub = 3 - 5;
document.write("Sum of " + num1 + " and " + num2 + " is " + sub + "<br>" );

// QNO 03
var num1 = 3;
var num2 = 5;
var multiplication = 3 * 5;
document.write("Sum of " + num1 + " and " + num2 + " is " + multiplication + "<br>" );

// QNO 04
var num1 = 3;
var num2 = 5;
var division = 3 / 5;
document.write("Sum of " + num1 + " and " + num2 + " is " + division + "<br>"  );

// QNO 05
var num1 = 3;
var num2 = 5;
var modulu = 3 % 5;
document.write("Sum of " + num1 + " and " + num2 + " is " + modulu + "<br>" );

// QNO 06
var myVariable;
document.write("Value after variable declaration is " +  myVariable + "<br>");
myVariable = 5;
document.write("Initial value: " + myVariable + "<br>");
myVariable++;
document.write("Value after increment is: " + myVariable + "<br>");
myVariable += 7;
document.write("Value after addition is: " + myVariable + "<br>");
myVariable--;
document.write("Value after decrement is: " + myVariable + "<br>");
myVariable;
var myreminder = myVariable % 3;
document.write("The reminder is: " + myreminder + "<br>");

// QNO 07
var movieTicket = 600;
var calculateTicket = movieTicket * 5;
document.write("Total cost to buy 5 tickets to a movie is " + calculateTicket + "PKR" + "<br>");

// QNO 08
document.writeln("<h1>" + "Table of 4 " + "<br>" + "</h1>");
var table = 4;
document.write(table + "x1=" + (table*1) + "<br>");
document.write(table + "x2=" + (table*2) + "<br>");
document.write(table + "x3=" + (table*3) + "<br>");
document.write(table + "x4=" + (table*4) + "<br>");
document.write(table + "x5=" + (table*5) + "<br>");
document.write(table + "x6=" + (table*6) + "<br>");
document.write(table + "x7=" + (table*7) + "<br>");
document.write(table + "x8=" + (table*8) + "<br>");
document.write(table + "x9=" + (table*9) + "<br>");
document.write(table + "x10=" + (table*10) + "<br>");

// QNO 09
var item1Price = 650;
var item2Price = 100;
var item1Quantity = 3; 
var item2Quantity = 7;
var shippingCost = 100;
document.write("Price of item 1 is " + item1Price + "<br>");
document.write("Quantity of item 1 is " + item1Quantity + "<br>");
document.write("Price of item 2 is " + item2Price + "<br>");
document.write("Quanity of item 2 is " + item2Quantity + "<br>");
document.write("Shipping charges " + shippingCost + "<br>");

// QNO 10
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks)*100;
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%" + "<br>");

// QNO 11
var usDollar = 10;
var saudiRiyals = 25;

var usPkr = 104.80;
var sauPkr = 28;

var totalPkr = (usDollar * usPkr) + (saudiRiyals * sauPkr);

document.write("Total Currency in PKR:" + totalPkr + "<br>");

// QNO 12
var someNumber = 10;
var arithmithic = ((someNumber + 5) * 10) / 2;
document.write("Final Result " + arithmithic + "<br>");

// QNO 13
var currentYear = 2016;
var birthYear = 1992;
var age1 = currentYear - birthYear;
var age2 = age1 - 1;
document.write("They are either " + age1 + " or " + age2 + " year old." + "<br>" );

// QNO 14
var favoriteSnack = "chocoalte chip";
var currentAge = 15;
var maximumAge = 65;
var amountPerDay = 3;
var yearsRemaining = maximumAge - currentAge;
var lifetimeSupply = yearsRemaining * 365 * amountPerDay;
document.write("You will need " + lifetimeSupply + " " + favoriteSnack + "s to last you until the ripe old age of " + maximumAge + "." + "<br>");

// CHAPTER 02

// QNO 01
var initialNumber = 10;

var result = (initialNumber + 5) * 2;
document.write("The value of a is: " + result);

var a = 10;
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

// QNO 02
var userName = prompt("Please enter your name");
console.log("Hello " + userName + "! Welcome.");

var userNumber = prompt("Please enter your number");
var number;
if(userName === null || userName.trim() === ""|| isNaN(userName)){
number = 5;
document.write("No valid number entered. Displaying table of 5 by default. <br><br>");
}else{
number = parseInt(userNumber);
document.write("Multiplication Table for " + number + "<br><br>");
}
for (let i = 1; i <= 10; i++) {
document.write(number + " x " + i + " = " + (number * i) + "<br>");
}

var subject1 = prompt("Enter the name of the first subject:");
var subject2 = prompt("Enter the name of the second subject:");
var subject3 = prompt("Enter the name of the third subject:");

var totalMarks = 100;

        
var obtainedMarks1 = prompt("Enter obtained marks for " + subject1 + ":");
var obtainedMarks2 = prompt("Enter obtained marks for " + subject2 + ":");
var obtainedMarks3 = prompt("Enter obtained marks for " + subject3 + ":");

var obtained1 = parseInt(obtainedMarks1);
var obtained2 = parseInt(obtainedMarks2);
var obtained3 = parseInt(obtainedMarks3);


var allTotal = obtained1 + obtained2 + obtained3;
var percentage = (allTotalTotal / (totalMarks * 3)) * 100;


        
document.write("<h2>Subject Total Marks Obtained Marks Percentage</h2>");
document.write("<table border='1'>");
document.write("<tr><th>Subject</th><th>Obtained Marks</th><th>Total Marks</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + obtained1 + "</td><td>" + totalMarks + "</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + obtained2 + "</td><td>" + totalMarks + "</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + obtained3 + "</td><td>" + totalMarks + "</td></tr>");
document.write("<tr><th>Total</th><td>" + allTotal + "</td><td>" + (totalMarks * 3) + "</td></tr>");
document.write("<tr><th>Percentage</th><td colspan='2'>" + percentage + "%</td></tr>");
document.write("</table>")

