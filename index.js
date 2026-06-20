'use strict'
alert("Quiz 'School knowledge'\n10 questions.\ Correct answer -> +1 point");

let score = 0, wrong = "";

(prompt("Ukraine`s capital?").toLowerCase() == "kyiv") ? score++ : wrong += "1. Capital of Ukraine\n";
(prompt("2+2?") == "4") ? score++ : wrong += "2. 2+2\n";
(prompt("The biggest planet?").toLowerCase() == "jupiter") ? score++ : wrong += "3. The biggest planet\n";
(prompt("Color of the sky?").toLowerCase() == "blue") ? score++ : wrong += "4. Sky color\n";
(prompt("How much days are there in a week?") == "7") ? score++ : wrong += "5. Week days\n";
(prompt("What part of the year after a spring?").toLowerCase() == "summer") ? score++ : wrong += "6. Part of the year\n";
(prompt("10/2?") == "5") ? score++ : wrong += "7. 10/2\n";
(prompt("Animal that makes 'meow' sound?").toLowerCase() == "cat") ? score++ : wrong += "8. Animal\n";
(prompt("The first alphabet letter?").toLowerCase() == "a") ? score++ : wrong += "9. 1st letter\n";
(prompt("How much are there months in a year?") == "12") ? score++ : wrong += "10. Monthes\n";

alert(
    "Ur result: " + score + "/10\n\n" +
    "Mistakes:\n" + (wrong || "No mistakes at all!")
);