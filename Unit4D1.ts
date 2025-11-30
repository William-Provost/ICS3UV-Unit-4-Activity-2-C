/**
 * @author Mr Coxall
 * @version 1.0.0
 * @date 2025-01-01
 * @fileoverview This program print out the letters of the alphabet from A to z.
 */

// variables
let characterASCIINumber2: number = 0;

// start out printing the CAPITAL letters
console.log("The letters of the alphabet from A to Z are:");

// loop to print CAPITAL letters from A to Z (ASCII 65 to 90)
for (
  let characterASCIINumber2 = 65;
  characterASCIINumber2 <= 90;
  characterASCIINumber2++
) {
  console.log(String.fromCharCode(characterASCIINumber2));
}

// now print the small letters
console.log("\nThe letters of the alphabet from a to z are:");

// loop to print small letters from a to z (ASCII 97 to 122)
for (
  let characterASCIINumber2 = 97;
  characterASCIINumber2 <= 122;
  characterASCIINumber2++
) {
  console.log(String.fromCharCode(characterASCIINumber2));
}

console.log("\nDone.");
