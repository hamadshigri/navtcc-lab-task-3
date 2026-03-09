// 1. Switch Statement
// Write a function that takes a day number (1-7) as input and returns the name of the day. Use
// a switch statement to return the correct day name based on the input.

// Solution:
function days(day) {
  switch (day) {
    case 1:
      return "Monday";
      break;
    case 2:
      return "Tuesday";
      break;
    case 3:
      return "Wednesday";
      break;
    case 4:
      return "Thursday";
      break;
    case 5:
      return "Friday";
      break;
    case 6:
      return "Saturday";
      break;
    case 7:
      return "Sunday";
      break;
    default:
      return "Invalid day number";
  }
}

console.log(days(5));

// --------------------------------------------------------------------------------------

// 2. Write a function that prints numbers from 1 to 10 using a while loop.

// Solution:
function printNum() {
  let i = 1;

  while (i <= 10) {
    console.log(i);
    i++;
  }
}

printNum();

// ---------------------------------------------------------------------------------------

// 3. Write a function that prints numbers from 10 to 1 using a do while loop.

// Solution:
function reverseNum() {
  let i = 10;
  do {
    console.log(i);
    i--;
  } while (i >= 1);
}

reverseNum();


// ---------------------------------------End Task------------------------------------------
