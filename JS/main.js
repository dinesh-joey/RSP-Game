// console.log("Hello Dinesh Welcome to JavaScript")
// console.log(typeof("JavaScript"))
// console.log(typeof(55))

// // STRINGS*********************************************************** 
// myVariable = "Mathematics";
// console.log(myVariable)

// // String Method charAt**********************************************
// console.log(myVariable.charAt(2))

// // String indexOf****************************************************
// console.log(myVariable.lastIndexOf("at"))
// console.log(myVariable.toUpperCase())

// // String Slice*****************************************************
// console.log(myVariable.slice(0,4))

// // String Lemgth Property*******************************************
// console.log(myVariable.length)

// console.log(myVariable.includes("M"))
// console.log("Dinesh loves Madhu".split(" "))

// // Numbers***********************************************************
// const myNumber = 42
// console.log(myNumber)

// Number.isNaN()
// isNaN()

// console.log(isNaN("Dinesh"))
// console.log(isNaN(25))

// // MATH PROPERTIES****************************************************

// console.log(Math.PI);
// console.log(Math.trunc(Math.PI));
// console.log(Math.round(4.5));
// console.log(Math.ceil(4.1));
// console.log(Math.floor(4.9));


// console.log(Math.pow(10,5));
// console.log(Math.min(10,2,50,0.2,120,0.1));
// console.log(Math.max(10,2,50,0.2,120,0.1));
// console.log(Math.random());
// console.log(Math.random());
// console.log(Math.random());


// console.log(Math.floor(Math.random()*100));

// const myName = "DINESH";

// console.log(myName.charAt(Math.floor(Math.random()*myName.length)));




// IF STATEMENTS*********************************************************

// let testScore = 50;
// let grade;
// let collegeStudent = false;

// if(testScore>=90) {
//     grade ='A';
// }

// else if(testScore>=80) {
//     grade = 'B';
// }
// else if(testScore>=70) {
//     grade = 'C';
// }
// else if(testScore>=60) {
//     grade = 'D';
// }
// else {
//     if(collegeStudent) {
//         grade = "Re-Enter";
//     }
//     else {
//         grade = "Fail";
// }
// }

// console.log(grade);





// SWITCH STATEMENTS************************************************

// switch (Math.floor(Math.random()*4)) {
//     case 1:
//         console.log(1);
//         break;
//     case 2:
//         console.log(2);
//         break;
//     case 3:
//         console.log(3);
//         break;
//     default:
//         console.log("Not Match!!")
// }

// let player = "Rock";
// let computer = "Papper";

// switch (player) {
//     case computer:
//         console.log("Tie..!")
//         break;
//     default:
//         console.log("NO Tie..!!")
// }


// TERNARY OPERATOR********************************************

// let subscriber = "Subscribed";
// let response = subscriber ? "Welcome Buddy" : "Kindly Subscribe..!";

// console.log(response);


// let testScore = 1;
// let grade = testScore > 89 ? "A" : testScore > 79 ? "B" : testScore > 69 ? "C" : "D";

// console.log(grade)


// let player = "Scissors";
// let computer = "Rock";
// let result = player === computer ? "Tie!!" : player === "Rock" && computer === "Papper" ? "Computer Wins.." : player === "Papper" && "computer" === "Scissors" ? "computer Wins.." : player === "Scissors" && computer === "Rock" ? "computer Wins.." : "player Wins ***";

// console.log(result);




// USER INPUT************************************************************

// let myBoolean = prompt("Enter your Name :");
// if (myBoolean) {console.log(myBoolean ?? "You didn't Enter Your Name ❌"); }
// else {
//     console.log("You didn't Enter Your Name ❌");
// }

// console.log(myBoolean.trim().length);


















// Your First Interactive Game
// let playGame = confirm("Shall we play rock, paper, scissors?");
// if (playGame) {
//     // play
//     let playerChoice = prompt("Plaese enter rock, paper, scissors");
//     if (playerChoice) {
//         let playerOne = playerChoice.trim().toLowerCase();
//         if (
//             playerOne === "rock" ||
//             playerOne === "paper" ||
//             playerOne === "scissors"
//         ) {
//             let computerChoice = Math.floor(Math.random() * 3 + 1);
//             let computer =
//               computerChoice === 1
//               ? "rock"
//               : computerChoice === 2
//               ? "paper"
//               : "scissors";

//             let result =
//               playerOne === computer
//                 ? "Tie game!"
//                 :playerOne ==="rock" && computer === "paper"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//                 :playerOne === "paper" && computer === "scissors"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//                 : playerOne === "scissors" && computer === "rock"
//                 ?`playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//                 :`playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne wins!`;
//             alert(result);
//             let playAgain = confirm("Play Again");
//             playAgain ? location.reload() : alert("Ok, thanks for playing.");
//         }   else {
//             alert("You didn't enter rock, paper, scissors.");
//         }
//     }   else{
//         alert("I guess you changed your mind. Maybe next time.");
//     }
// }   else {
//     alert("Ok, maybe next time.")
// }
























// While Loop ********************************************************

// let i = 1;
// while (i <= 100){
//     console.log(i);
//     i = i + 1;
// }

// DO WHILE LOOP********************************************************\

// let i = 50;
// do {
//     console.log(i);
//     i = i+1;
// } while(i < 50)


// for loop*************************************************************

// let name="DINESH MADHUMITHA";
// for(let i=0;i <= name.length;i++)
// {
//     console.log(name.charAt(i));
// }

// CONTINUE********************************************************

// let text = '';

// for(let i = 0; i < 10; i++) {
//     if(i === 3) {
//         continue;
//     }
//     text = text + i;
// }
// console.log(text);

// FUNCTIONS************************************************************

// email = "contactdineshjoey683@gmail.com";
// console.log("contactdineshjoey683@gmail.com".slice(0, email.indexOf("@")));


// function getUserNameFromEmai(email){
//     return(email.slice(0,email.indexOf("@")));
// }
// console.log(getUserNameFromEmai("contactdineshjoey683@gmail.com"));



// function toProperCase(name) {
//     return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
// }

// console.log(toProperCase("DINESH"))





// SCOPe*****************************************************************







































// ARRAY************************************************************

// const myArray = [];
// adding elements

// myArray[0] = "Dinesh";
// myArray[1] = "Madhumitha";
// myArray[2] = 2518
// myArray[3] = true

// console.log(myArray);
// console.log(myArray.length)



















// if Statements********************************************

// let testScore = 65;
// let grade;
// let collegeStudent = true;

// if (testScore >= 90) {
//     grade = "A";
// }else if (testScore >= 80) {
//     grade = "B";
// }else if (testScore >= 70) {
//     grade = "C";
// }else if (testScore >= 60) {
//     grade = "D";
// }
// else {
//     if (collegeStudent) {
//         grade = "Re-Enter";
//     }else {
//     grade = "Fail";
// }
// }

// console.log(grade);



// Switch Statements*****************************************


// let player = "rock";
// let computer = "rock";
// switch (player) {
//     case computer:
//         console.log("Tie...");
//         break;
//     case "rock":
//         if(computer === "scissors") {
//             console.log("player Wins...");
//         }
//         else {
//             console.log("computer Wins...")
//         }
//         break;
//     default:
//         console.log("No Tie !!");
// }
















// Ternary Opertors *******************************************************


// let subscriber = "Subscribed";
// let response = subscriber ? "Welcome (:" :"Kindly subscribe";
// console.log(response);




// let testScore = 50;
// let grade = testScore >= 89 ? "A" : testScore >= 79 ? "B" : testScore >= 50 ? "C" : "Fail ):";
// console.log(grade);










// example******************

// let player = "rock";
// let computer = "scissors";
// let result = 
//     player === computer 
//     ? "Tie.."
//     : player === "rock" && computer === "papper"
//     ? "💻Computer wins.."
//     : player === "papper" && computer === "scissors"
//     ? "💻Computer wins.."
//     : player === "scissors" && computer === "rock"
//     ? "💻computer wins.."
//     : "👱🏻Player wins...";
//     console.log(result);

















// User input***********************************************************



// let my = prompt("Hi Dinesh...Welcome to JavaScript ( :");
// if (my) {
//     console.log(my ?? "User didn't Enter your Name..!");
// }
// else {
//     console.log("User didn't Enter your Name...!");
// }
// console.log(my.trim().length);




// let playGame = confirm("Shall we play rock, paper, or scissors?");
// if (playGame) {
//   //play
//   let playerChoice = prompt("Please enter rock, paper, or scissors.");
//   if (playerChoice) {
//     let playerOne = playerChoice.trim().toLowerCase();
//     if (
//       playerOne === "rock" ||
//       playerOne === "paper" ||
//       playerOne === "scissors"
//     ) {
//       let computerChoice = Math.floor(Math.random() * 3 + 1);
//       let computer =
//         computerChoice === 1
//           ? "rock"
//           : computerChoice === 2
//           ? "paper"
//           : "scissors";

//       let result =
//         playerOne === computer
//           ? "Tie game!"
//           : playerOne === "rock" && computer === "paper"
//           ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//           : playerOne === "paper" && computer === "scissors"
//           ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//           : playerOne === "scissors" && computer === "rock"
//           ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer wins!`
//           : `playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne wins!`;
//       alert(result);
//       let playAgain = confirm("Play Again?");
//       playAgain ? location.reload() : alert("Ok, thanks for playing ( :");
//     } else {
//       alert("You didn't enter rock, paper, or scissors.");
//     }
//   } else {
//     alert("I guess you changed your mind. Maybe next time ) :");
//   }
// } else {
//   alert("Ok, maybe next time ) :");
// }



// 



// let playGame = confirm("Shall we play rock, paper, scissors?");
// if (playGame){
//   // Play Game
//   let playerChoice = prompt("Please enter rock, paper,or scissors.");
//   if(playerChoice) {
//     let playerOne = playerChoice.trim().toLowerCase();
//     if (
//       playerOne === "rock" ||
//       playerOne === "paper" ||
//       playerOne === "scissors"
//     ) {
//       let computerChoice = Math.floor(Math.random() * 3 + 1);
//       let computer =
//         computerChoice === 1
//           ? "rock"
//           : computerChoice === 2
//           ? "paper"
//           : "scissors";
//       let result =
//         playerOne === computer
//           ? "Tie game !"
//           : playerOne === "rock" && computer === "paper"
//           ? "Computer Wins.."
//           : playerOne === "paper" && computer === "scissors"
//           ? "Computer Wins.."
//           : playerOne === "scissors" && computer === "rock"
//           ? "computer Wins.."
//           : "PlayerOne Wins......."
//       alert(result);
//       let playAgain = confirm("Play Again ?");
//       playAgain ? location.reload()
//       : alert("Ok, thanks for playing ( :");
//     } else {
//       alert("You didn't enter rock, paper, or scissors.");
//     }
//   } else {
//     alert("I guess you changed your mind, maybe next time ..!")
//   }
// } else {
//   alert("Ok, maybe next time");
// }










// LOOP*  *********************************************************


// let i = 50;
// do {
//   console.log(i);
//   i = i + 5;
// } while(i < 50)


// for loop*********************************************************************

// for(i = 0; i <=50; i++) {
//   console.log(i);
// }


// let fullName = "Dinesh";
// let age = 22;
// let isStudent = false;

// document.getElementById("p1").textContent = `Your name is ${fullName}`;
// document.getElementById("p2").textContent = `Your are ${age} years old`;
// document.getElementById("p3").textContent = `Enrolled: ${isStudent}`;

// let username = window.prompt("What's your name ?")

// let username;
// document.getElementById("mySubmit").onclick = function() {
//   username = document.getElementById("myText").value;
//   console.log(username);
// }




// increse decresse***************************************

// const decreaseBtn = document.getElementById("decreaseBtn");
// const resetBtn = document.getElementById("resetBtn");
// const increaseBtn = document.getElementById("increaseBtn");
// const countLabel = document.getElementById("countLabel");

// let count = 0;

// increaseBtn.onclick = function() {
//   count++;
//   countLabel.textContent = count;
// }

// decreaseBtn.onclick = function() {
//   count--;
//   countLabel.textContent = count;
// }
// resetBtn.onclick = function() {
//   count = 0;
//   countLabel.textContent = count;
// }




// const myCheckBox = document.getElementById("myCheckBox");
// const visaBtn = document.getElementById("visaBtn");
// const masterCardBtn = document.getElementById("masterCardBtn");
// const platinumBtn = document.getElementById("platinumBtn");
// const mySubmit = document.getElementById("mySubmit");
// const subResult = document.getElementById("subResult");
// const paymentResult = document.getElementById("paymentResult");

// mySubmit.onclick = function() {
//     if(myCheckBox.checked){
//       subResult.textContent = `You are Subscribed🖖🏻`;
//     }
//     else {
//       subResult.textContent =  `You are NOT subscribed! ) :`
//     }

//     if(visaBtn.checked){
//       paymentResult.textContent = `You are paying with visa`;
//     }
//     else if(masterCardBtn.checked){
//       paymentResult.textContent = `You are paying with MasterCard`
//     }
//     else if(platinumBtn.checked){
//       paymentResult.textContent = `You are paying with Platinum Card`
//     }
//     else{
//       paymentResult.textContent = `You must select a payment method before you proceed..!`
//     }
// }










// let day = 5;

// switch(day){
//   case 1:
//     console.log("It is Monday");
//     break;
//   case 2 :
//     console.log("It is Tuesday");
//     break;
//   case 3 :
//     console.log("It is Wednesday");
//     break;
//   case 4 :
//     console.log("It is Thursday");
//     break;
//   case 5 :
//     console.log("It is Friday");
//     break;
//   case 6 :
//     console.log("It is Saturday");
//     break;
//   case 7 :
//     console.log("It is Sunday");
//     break;
//   default:
//     console.log(`${day} is not a day`)
// }










// SLICING*************************************************************

// const email = "dinesh7@gmail.com";

// let username = email.slice(0, email.indexOf("@"));
// let extension = email.slice(email.indexOf("@") + 1);

// console.log(username);
// console.log(extension)


// const email = "dineshjoey683@gmail.com";

// let username = email.slice(0, email.indexOf("@"));
// let extension = email.slice(email.indexOf("@") + 1);

// console.log(username);
// console.log(extension);









// METHOD CHAINING*******************************************************
// *****************METHOD - 1**************************

// let username = window.prompt("Enter Your User Name :")

// username = username.trim();
// let letter = username.charAt(0);
// letter = letter.toUpperCase();

// let extraChars = username.slice(1);
// extraChars = extraChars.toLowerCase();
// username = letter + extraChars;

// console.log(username);

// ********************METHOD - 2**************************************

// username = username.trim().charAt(0).toUpperCase() + username.trim().slice(1).toLowerCase();

// console.log(username);



//  LOGICAL  OPERATORS ************************************************
//       AND == &&
//       OR  == ||
//       NOT == !

// const temp = 2;

// if(temp > 0 && temp <= 30){
//   console.log("The Weather is Good🌞");
// }
// else {
//   console.log("The Weather is Bad...🥵")
// }







//  WHILE LOOP********************************************

// let username = "";
// while(username === "" || username === null){
//   username = window.prompt(`Enter your name :`)
// }

// console.log(`Hello ${username}`);


// let loggedIn = false;
// let username;
// let password;

// while(!loggedIn){
//   username = window.prompt(`Enter your UserName :`);
//   password = window.prompt(`Enter your password :`);

//     if(username === "myUsername" && password === "myPassword"){
//       loggedIn = true;
//       console.log("You are logged in..")
//     }
//     else {
//       console.log("Invalid credentials! Please try again")
//     }
// }





// FOR LOOP **************************************************

// for(let i = 1; i <= 20; i++){

//   if(i == 5){
//     break;
//   }
//   else {
//     console.log(i);
//   }
// }







// NUMBER GUESSING GAME***********************************************

// const minNum = 1;
// const maxNum = 100;
// const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

// let attempts = 0;
// let guess;
// let running = true;

// while(running){

//     guess = window.prompt(`Guess a number between ${minNum} - ${maxNum}`);
//     guess = Number(guess);
    
//     if(isNaN(guess)){
//         window.alert("Please enter a valid number");
//     }
//     else if(guess < minNum || guess > maxNum) {
//         window.alert("Please enter a valid number");
//     }
//     else{
//         attempts++;
//         if(guess < answer){
//             window.alert("TOO LOW! TRY AGAIN!");
//         }
//         else if(guess > answer){
//             window.alert("TOO HIGH! TRY AGAIN!");
//         }
//         else{
//             window.alert(`correct! The answer was ${answer}. It took you ${attempts}attempts`);
//             running = false;
//         }
//     }

// }






























//  Functions **************************************************************


// function happyBirthday(username, age){
//     console.log("Happy Birthday to you!");
//     console.log("Happy Birthday to you!");
//     console.log(`Happy Birthday dear ${username}!`);
//     console.log("Happy Birthday to you!");
//     console.log(`You are ${age} years old`);
// }

// happyBirthday("Dinesh", 22);




// function add(x, y){
//     let result = x + y;
//     return result;
// }

// function divide(x, y){
//     return x / y;
// }
// function multiply(x, y){
//     return x * y;
// }


// function isEven(number){

//     return number % 2 === 0 ? true : false;
// }

// function isValidEmail(email){
//     return email.includes("@") ? true : false;

//         //   ( O r )

//     // if(email.includes("@")){
//     //     return true;
//     // }
//     // else{
//     //     return false;
//     // }
// }

// console.log(isValidEmail("Dineshjoey683@gmail.com"));
// console.log(isValidEmail("Dineshjoey683.com"));
// console.log(isValidEmail("Dineshjoey683gmail.com"));






//  Variable Scope* ****************************************************

// let x = 3;

// function2();

// function function1(){
//     console.log(x);
// }

// function function2(){
//     console.log(x);
// }














//  FUNCTIONS *********************************************************


// function sum(num1, num2){
//     return num1 + num2;
// }
// console.log(sum(2, 1));




// function getNameFromEmail(email){
//     return(email.slice(0, email.indexOf("@")));
// }

// console.log(getNameFromEmail("dineshjoey683@gmail.com"));

// function getNameFromEmail(email){
//     return(email.slice(0, email.indexOf("@")));
// }
// console.log(getNameFromEmail("xxxxxxxxxxxxxyyyyyyyyyyyyy@gmila.com"));


// function getUserNameFromEmail(email){
//     return(email.slice(0, email.indexOf("@")));
// }

// console.log(getUserNameFromEmail("murali@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("jaya@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("pradeep@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("amaravathi@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("dinesh@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("madhumitha@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("krishna@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("shivan@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("munsami@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("frontend@gmail.com".toUpperCase()));
// console.log(getUserNameFromEmail("developer@gmail.com".toUpperCase()));


// function toProperCase(name){
//     return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
// }

// console.log(toProperCase("diNesH"));













//  ARRAY **************************************************************

// const myArray = [];

// myArray[0] = "Dinesh";
// myArray[1] = "Joey";
// myArray[2] = 2518;
// myArray[3] = true;

// console.log(myArray);

// // console.log(myArray.length);

// // // console.log(myArray[1]);
// //            // (OR)
// // console.log(myArray[myArray.length - 4]);

// myArray.push("Front-End Developer");
// console.log(myArray);

// myArray.unshift("Web Developer");
// console.log(myArray);

// myArray.pop();
// console.log(myArray);

// myArray.shift();
// console.log(myArray);


// const myArray = [];
// myArray[0] = "India";
// myArray[1] = "Russia";
// myArray[2] = "china";
// myArray[3] = "America";

// console.log(myArray);

// myArrayA = ["Nature", "Cold", 99];
// console.log(myArrayA);

// const NewArray = [...myArray,...myArrayA]; // ...,... is concat or add in one line
// console.log(NewArray);



// const myArray = [];
// // Adding elements....

// myArray[0] = "Dinesh";
// myArray[1] = "Madhi"
// myArray[2] = 999;
// myArray[3] = true;

// console.log(myArray);

// // console.log(myArray.length);
// // console.log(myArray[0]);
// // console.log(myArray[myArray.length-1]);

// myArray.push("Love");   // **** push is used to add in last element.****
// console.log(myArray);

// // **** pop is used to delete last element.****
// myArray.pop();
// console.log(myArray);

// // **** unshift is used to add in front element. ****
// myArray.unshift("Love");
// console.log(myArray);

// // **** Shift is used to delete in front element. ****
// myArray.shift();
// console.log(myArray);


// const earnMoneyA = ["FrontEnd", "Backend", "Fullstack"];
// const earnMoneyB = ["AI", "Blockchain", "DataAnalyst"];

// const growMoneyA = ["Stocks", "Realestate", "Fixed Income"];
// const growMoneyB = ["Options", "Features"];

// const giveMoney = ["Quality Education"];


// console.log(earnMoneyA[1],earnMoneyB[2]);

// const earnMoney = [earnMoneyA,earnMoneyB];
// const growMoney = [growMoneyA,growMoneyB];

// console.log(earnMoney[0][1], giveMoney[0]);

// const Dinesh = [earnMoney, growMoney, giveMoney];
// console.log(Dinesh[0][0][1]);





// **** Rock, paper, scissors Game update using Array and while...****

// let playGame = confirm("Shall We Play Game ?");
// if(playGame) {
//     while (playGame) {
//         const playerChoice = prompt("Please enter rock, paper, or scissors");
//         if(playerChoice || playerChoice == "") {
//             const playerOne = playerChoice.trim().toLowerCase();
//             if (
//                 playerOne === "rock" ||
//                 playerOne === "paper" ||
//                 playerOne === "scissors"
//             ) {
//                 const computerChoice = Math.floor(Math.random() * 3);
//                 const rpsArray = ["rock", "paper", "scissors"];
//                 const computer = rpsArray[computerChoice];

//                 const result = 
//                 playerOne === computer
//                 ? "Tie game!"
//                 : playerOne === "rock" && computer === "paper"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins..`
//                 : playerOne === "paper" && computer === "scissors"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins..`
//                 : playerOne === "scissors" && computer === "rock"
//                 ? `playerOne: ${playerOne}\nComputer: ${computer}\nComputer Wins..`
//                 : `playerOne: ${playerOne}\nComputer: ${computer}\nplayerOne Wins..`
//                 alert(result);
//                 playGame = confirm("Play Again ?")
//                 if (!playGame) alert("Ok, thanks for playing ( :");
//                 continue;
//             } else {
//                 alert("You didn't enter rock, paper, scissors");
//                 continue;
//             }
//         } else {
//             alert("I guess you have changed your mind, Maybe next time");
//             break;
//         }
//     }
// } else {
//     alert("Ok. maybe next time.")
// }




















// const initGame = () => {
//     const startGame = confirm("Shall we play rock, paper, scissors?");
//     startGame ? playGame() : alert("Ok, maybe next time.");
// };

// // Game flow function 
// const playGame = () => {
//   while(true) {
//     let playerChoice = getPlayerChoice();
//     playerChoice = formatPlayerChoice(playerChoice);
//     if(playerChoice === "") {
//         invalidChoice();
//         continue;
//     }
//     if(!playerChoice) {
//         decidedNotToPlay();
//         break;
//     }
//     playerChoice = evaluatePlayerChoice(playerChoice);
//     if(!playerChoice) {
//         invalidChoice();
//         continue;
//     }
//     const computerChoice = getComputerChoice();
//     const result = determineWinner(playerChoice, computerChoice);
//     displayResult(result);
//     if(askToPlayAgain()) {
//         continue;
//     } else {
//       thanksForPlaying();
//       break;
//     }
//   }
// };

// const getPlayerChoice = () => {
//     return prompt("Please enter rock, paper, scissors.");
// };


// const formatPlayerChoice = (playerChoice) => {
//     if (playerChoice || playerChoice === "") {
//         return playerChoice.trim().toLowerCase();
//     } else {
//         return false;
//     }
// };


// const decidedNotToPlay = () => {
//     alert("I guess you changed your mind. Maybe next time.");
// };


// const evaluatePlayerChoice = (playerChoice) => {
//     if (
//         playerChoice === "rock" ||
//         playerChoice === "paper" ||
//         playerChoice === "scissors"
//     ) {
//         return playerChoice;
//     } else {
//         return false;
//     }
// };


// const invalidChoice = () => {
//     alert("You didn't enter rock, paper, or scissors.");
// };



// const getComputerChoice = () => {
//     const randomNumber = Math.floor(Math.random() * 3);
//     const rpsArray = ["rock", "paper", "scissors"];
//     return rpsArray[randomNumber];
// };


// const determineWinner = (player, computer) => {
//     const winner = 
//     player === computer
//       ? "Tie Game!"
//       : player === "rock" && computer === "paper"
//       ? `playerOne: ${player}\nComputer: ${computer}\nComputer wins!`
//       : player === "paper" && computer === "scissors"
//       ? `playerOne: ${player}\nComputer: ${computer}\nComputer wins!`
//       : player === "scissors" && computer === "rock"
//       ? `playerOne: ${player}\nComputer: ${computer}\nComputer wins!`
//       : `playerOne: ${player}\nComputer: ${computer}\nplayer wins!`

//     return winner;
// };


// const displayResult = (result) => {
//     alert(result);
// };


// const askToPlayAgain = () => {
//     return confirm("Play Again?");
// };


// const thanksForPlaying = () => {
//     alert("Ok, thanks for playing.");
// };



// initGame();






















































































































const resultDisplay = document.getElementById("result");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    playRound(button.id);
  });
});

const playRound = (playerChoice) => {
  resultDisplay.classList.remove("win", "lose", "tie");
  resultDisplay.style.opacity = "0";
  resultDisplay.textContent = "Computer is thinking... 🤔";

  setTimeout(() => {
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    resultDisplay.textContent = result.message;
    resultDisplay.classList.add(result.className);
    resultDisplay.style.opacity = "1";

  }, 800);
};

const getComputerChoice = () => {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
};

const determineWinner = (player, computer) => {

  if (player === computer) {
    return {
      message: `Tie! Both chose ${player}`,
      className: "tie"
    };
  }

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return {
      message: `You chose ${player}, Computer chose ${computer}. You Win! 🎉`,
      className: "win"
    };
  }

  return {
    message: `You chose ${player}, Computer chose ${computer}. Computer Wins! 😢`,
    className: "lose"
  };
};



























