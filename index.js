// Import the readline-sync package
const readlineSync = require("readline-sync");

// Create a variable to store the password
let password;

// Use a do-while loop so it always asks at least once
do {
  password = readlineSync.question("Enter a password: ");

  // Check all password rules
  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (!hasMinLength || !hasUppercase || !hasNumber) {
    console.log("❌ Password does not meet all requirements. Try again!\n");
  }

} while (password.length < 8 || !/[A-Z]/.test(password) || !/[0-9]/.test(password));

console.log("✅ Password accepted! You have successfully set your password.");
