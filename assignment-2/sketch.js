let name = prompt("Hello, what is your name?");
alert("Welcome " + name + ", it's a pleasure to greet you!");

let numInput = prompt("Please enter an integer value:"); 
let num = Number(numInput); 

let numInput2 = prompt("Please enter a second integer value:");
let num2 = Number(numInput2);

alert("Let me show you what I can do with the numbers " + num + " and " + num2 + ":");
  alert(num + " + " + num2 + " = " + (num + num2));
  alert(num + " - " + num2 + " = " + (num - num2));
  alert(num + " * " + num2 + " = " + (num * num2));
  alert(num + " / " + num2 + " = " + (num / num2));
  alert(num + " % " + num2 + " = " + (num % num2));
let maxNum = (num > num2) ? num : num2;
  let minNum = (num < num2) ? num : num2;
  alert("The max of " + num + " and " + num2 + " is " + maxNum);
  alert("The min of " + num + " and " + num2 + " is " + minNum);

let decimal = prompt("Please enter a value with a decimal part:");
  decimal = Number(decimal)

 alert("Let me show you what I can do with the number " + decimal + ":");
  alert("The negative of " + decimal + " is " + (-decimal));
  alert("The sine of " + decimal + " radians is " + Math.sin(decimal));
  alert("The cosine of " + decimal + " radians is " + Math.cos(decimal));
  alert(decimal + "^10 = " + Math.pow(decimal, 10));
  alert("Square root of " + decimal + " = " + Math.sqrt(decimal));
  alert("Rounded " + decimal + " = " + Math.round(decimal));
  alert("Floor of " + decimal + " = " + Math.floor(decimal));
  alert("Ceiling of " + decimal + " = " + Math.ceil(decimal));
  alert("Absolute value of " + decimal + " = " + Math.abs(decimal));

let favnum = prompt("What's your favorite number?")

let answer = (favnum * 100) / 67

alert("Did you know? " + favnum + " is 67% of " + answer);

alert("Thanks for chatting with me, " + name + "! Have a great day!👋")

