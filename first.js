/*const student = {
    fullName: 'Hassan Sardar',
    age: 20,
    Cgpa: 3.4,
    isGraduated: true
};
console.log(student["Cgpa"]);
student["age"] = student["age"] + 1;
student["isGraduated"] = false;
console.log(student["isGraduated"]);*/

/*const product = {
    name: 'Ball Pen',
    price: 270 ,
    offer: 20,
    rating: 4.5,
    isAvailable: true
};*/
/*const profle = {
    username: '@Hassan Sardar',
    isFollowing: true,
    followers: 1000,
    following: 500,
    posts: 200,
}; */
//Arithmetic Operators
/*let a = 9;
let b = 4;
console.log("a =",a, "& b =",b);
console.log("a + b =", a + b);
console.log("a - b =", a - b);
console.log("a * b =", a * b);
console.log("a / b =", a / b);
console.log("a % b =", a % b);
console.log("a ** b =", a ** b);
//Increment/Decrement
let = 9;
let = 4;
console.log("a =",a, "& b =",b);
a++;
console.log("a =",a);
b--;
console.log("b =",b);*/
//Conditional Statements
/*let age = 25;
if (age > 18) {
    console.log("You are eligible to vote.");
};*/
/*let num = prompt("Enter a number:");
if (num % 5 === 0) {
    console.log(num, "is a multiple of 5.");
} else {
    console.log(num, "is not a multiple of 5.");
}*/
/*let score =prompt("Enter your score(0-100):");
let grade;
if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 70 && score < 89) {
    grade = "B";
} else if (score >= 60 && score < 69) {
    grade = "C";
} else if (score >= 50 && score < 59) {
    grade = "D";
} else if (score >= 0 && score < 49) {
    grade = "F";
}
console.log('According to your score, your grade is:', grade);*/
//for loop
/*for (let i = 1; i <= 5; i++) {
    console.log(i);
};
for(count = 1; count <= 10; count++) {
    console.log("Hassan Sardar");
};
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum = sum + i;
};
console.log("Sum:", sum);
console.log("loop has ended");*/
/*let i = 1;
while(i <= 5) {
    console.log("i =", i);
    i++;
}*/
/*let fullName = prompt("Enter your full name without spaces:");
let username =  fullName + "433" + "@gmail.com";
console.log("Your username is:", username);*/
/*let items = [250,645,300,900,50]
let i = 0;
for (i = 0; i < items.length; i++) {
    let offer = items[i] / 10;
    items[i] -= offer;
}
console.log("Updated prices:", items);*/
/*let gameNum = 25;
let userNum = prompt("Guess the game number:");
while (userNum != gameNum) {
    userNum = prompt("Wrong guess! Try again:");
}
console.log("Congratulations! You guessed the correct number.");*/
/*let str1 = "apna";
let str2 = "college";
let result = "I am learning coding from " + str1 + " " + str2;
console.log(result);*/
/*let str = "Hellolololololololo";
console.log(str.replaceAll("lo", "p"));*/
/*let str = "ILoveJavaScript";
console.log(str.charAt(6));*/
/*let appName  = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
appName.shift("Bloomberg");
console.log(appName);*/
/*let appName  = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
appName.splice(2, 1, "Ola");
console.log(appName);*/
/*let appName  = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];
appName.push("Amazon");
console.log(appName);*/
/*let modeBtn = document.querySelector("#mode");
let body = document.querySelector("body");
let currentMode = "light";
modeBtn.addEventListener("click",() => {
    if (currentMode === "light") {
        currentMode = "dark";
         body.classList.add("dark");
        body.classList.remove("light");
    } else {
         currentMode = "light";
         body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log("Current mode:", currentMode);
});*/
//Rock Paper Scissors
let userScore = 0;
let compScore = 0;
const choices =document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};
const drawGame = () => {
    msg.innerText = "Game was Draw.Play again!";
    msg.style.backgroundColor = "#081b31";
};
const showWinner = (userWin,userChoice,compChoice) => {
    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    };
};
    const PlayGame = (userChoice) =>{
        const compChoice = genCompChoice();
        if (userChoice === compChoice) {
            drawGame();
        } else {
            let userWin = true;
            if (userChoice ==="rock") {
                //scissors , paper
                userWin = compChoice === "paper" ? false : true;
            } else if (userChoice === "paper") {
                //rock , scissors
                userWin = compChoice === "scissors" ? false : true;
            } else {
                //rock , paper
                userWin = compChoice === "rock" ? false : true;
            }
           showWinner(userWin,userChoice,compChoice);
        }
        };
        choices.forEach((choice) => {
            choice.addEventListener("click", () => {
                const userChoice = choice.getAttribute("id");
                PlayGame(userChoice);
            });
        });