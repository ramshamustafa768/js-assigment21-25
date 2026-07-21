// Question 1
// var firstName = prompt("Enter your first name:");

// var lastName = prompt("Enter your last name:");

// var fullName = firstName + " " + lastName;

// alert("Hello, " + fullName + "! Welcome.");



// Question 2

// var mobileModel = prompt("Enter your favorite mobile phone model:");

// var length = mobileModel.length;

// document.write("My favorite phone is: " + mobileModel + "<br>");
// document.write("Length of string: " + length);


// Question 3

// var country = "Pakistani";

// var index = country.indexOf("n");

// document.write("String: " + country + "<br>");
// document.write("Index of 'n': " + index);


// Question 4

//  var letter = "hello world";

// var index = letter.lastIndexOf('l')

// document.write("String: " + letter + "<br>");
// document.write(" last Index of 'l': " + index);

// Question 5

// var country = "Pakistani";

// var character = country.charAt(3);

// document.write("String: " + country + "<br>");
// document.write("Character at index 3: " + character);

// Question 6

// var firstName = prompt("Enter your first name:");

// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);

// alert("Hello, " + fullName + "!");
// document.write("Hello, " + fullName + "!");


// Question 7

// var city = "Hyderabad";

// var newCity = city.replace("Hyder", "Islam");

// document.write(newCity);


// Question 8

// var message = "Ali and Sami are best friends. They play cricket and football together.";

// var newMessage = message.replaceAll("and", "&");

// document.write("Before: " + message + "<br><br>");
// document.write("After: " + newMessage);


// Question 9


// var str = "472";

// var num = Number(str);

// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br><br>");

// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);


// Question 10

// var userInput = prompt("Enter any text:");

// var upperCase = userInput.toUpperCase();

// document.write("User Input: " + userInput + "<br>");
// document.write("Upper Case: " + upperCase);


// Question 11
// var userInput = prompt("Enter any text:");

// var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();

// document.write("User Input: " + userInput + "<br>");
// document.write("Title Case: " + titleCase);

// Question 12



// var num = 35.36;

// var str = num.toString();

// var result = str.replace(".", "");

// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);


// Question 13

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
// userInput = userInput.toLowerCase();

// var found = false;

// for (var i = 0; i < A.length; i++) {

//     if (userInput === A[i]) {
//         found = true;
//         document.write(userInput + " is available at index " + i + " in our bakery.");
//         break;
//     }

// }

// if (found === false) {
//     document.write("We are sorry. " + userInput + " is not available in our bakery.");
// }



// Question 14


// var university = "University of Karachi";

// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//     document.write(arr[i] + "<br>");
// }



// Question 15

// var str = "pakistan"

// document.write(str.charAt(str.length -1));



// Question 16


// var str = "The quick brown fox jumps over the lazy dog"


// str = str.toLowerCase();


// var arr = str.split(" ")


// var count = 0 ;


// for (let index = 0; index < arr.length; index++) {


//     if (arr[index]=== "the" ) {
//         count++
//     }
    
// }
// document.write("Text: " + str + "<br>")
// document.write("There are " + count + " occurrence(s) of word 'the'.");



// Question 17

// var passwaord = prompt("Enter a passwaord");

//  var hasAlphabet = false;
// var hasNumber = false;
// var isValid = true;

// if (passwaord.length < 6) {
//     isValid= false;                                                                      
// }


// var firstchar = passwaord.charCodeAt(0);

// if (firstchar >= 48 && firstchar <= 57) {
//     isValid= false;
// }

// for (var index = 0; index < passwaord.length; index++) {
// var code = passwaord.charCodeAt(index)  ;


// if (( code >= 65 && code <=90 ) || (code >=97  && code <= 122)) {
// hasAlphabet = true;    
// }

// if (code >=48 && code <=57) {

//     hasNumber = true;

// }}

// if (isValid && hasAlphabet && hasNumber) {
//     document.write("Password is valid.");
// } else {
//     alert("Please enter a valid password.");
// }




// Question 18
var username = prompt("Enter your username:");

var isValid = true;

for (var i = 0; i < username.length; i++) {

    var code = username.charCodeAt(i);

    if (code == 33 || code == 44 || code == 46 || code == 64) {
        isValid = false;
        break;
    }

}

if (isValid) {
    document.write("Valid Username: " + username);
} else {
    alert("Please enter a valid username.");
}




