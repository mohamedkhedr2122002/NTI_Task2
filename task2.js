
////////////////////////////////////task1///////////////////////////////////

// let numbers = [5, -3, 12, -7, 9, 0, -2, 15, -6, 8];

// let sumPositive = 0;
// let sumAll = 0;

// for (let i = 0; i < numbers.length; i++) {
//   let num = numbers[i];
//   if (num < 0) {
//     sumAll += num;
//     continue;
//   }
//   sumPositive += num;
//   sumAll += num;
// }

// console.log("Sum of positive numbers:", sumPositive);
// console.log("Sum of all numbers:", sumAll);


// console.log("Modified array:", numbers);


//////////////////////////////////////task2///////////////////////////////////////////////////

// let student = {
//   name: "Ali",
//   age: 20,
//   grade: "B",
//   isGraduated: false
// };

// console.log("Name:", student.name);
// console.log("Age:", student.age);

// student.grade = "A";

// console.log("Properties:", Object.keys(student));
// console.log("Values:", Object.values(student));

// student.email = "ali@example.com";

// delete student.isGraduated;
// console.log("Updated Student:", student);

/////////////////////////////////////////////////guess the number///////////////////////////////////////////////////


// Guess the Secret Number Game

// Secret number between 1 and 50
const secretNumber = Math.floor(Math.random() * 50) + 1;
let attempts = 0;
let guess = 0;

alert("🎯 Welcome to Guess the Secret Number!\nI'm thinking of a number between 1 and 50.");

// Loop until the player guesses correctly
while (guess !== secretNumber) {
  guess = Number(prompt("Enter your guess (between 1 and 50):"));
  attempts++;

  if (isNaN(guess) || guess < 1 || guess > 50) {
    alert("⚠️ Please enter a valid number between 1 and 50.");
  } else if (guess === secretNumber) {
    alert(`🎉 Congratulations! You found the secret number ${secretNumber}!\n✅ You guessed it in ${attempts} attempt(s).`);
    break;
  } else if (guess < secretNumber) {
    alert("🔼 Too low! Try again.");
  } else {
    alert("🔽 Too high! Try again.");
  }
}









