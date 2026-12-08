const toggleBtn = document.getElementById("toggle-theme");
const card = document.getElementById("main");

// Default: Dark Mode
card.classList.remove("light-mode");

toggleBtn.addEventListener("click", () => {
  card.classList.toggle("light-mode");

  // Save Preference
  if (card.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }
});

// Load saved preference
if (localStorage.getItem("theme") === "light") {
  card.classList.add("light-mode");
}

// const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
// "/"];

let letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

let numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

let symbols = [
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

const letterInput = document.getElementById("letter");
const numberInput = document.getElementById("number");
const symbolInput = document.getElementById("symbol");
const generateButton = document.getElementById("generate-btn");
const firstPassword = document.getElementById("password1");
const secondPassword = document.getElementById("password2");

function getSecureRandomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const buffer = new Uint32Array(1);
  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);
  return buffer[0] % max;
}

function generatePassword(letterCount, numberCount, symbolCount) {
  let generatedLetters = [];
  let generatedNumbers = [];
  let generatedSymbols = [];

  function getRandomChar(pool) {
    const index = getSecureRandomInt(pool.length);
    return pool[index];
  }

  for (let i = 0; i < letterCount; i++) {
    generatedLetters.push(getRandomChar(letters));
  }

  for (let i = 0; i < numberCount; i++) {
    generatedNumbers.push(getRandomChar(numbers));
  }

  for (let i = 0; i < symbolCount; i++) {
    generatedSymbols.push(getRandomChar(symbols));
  }

  let passwordArray = [
    ...generatedLetters,
    ...generatedNumbers,
    ...generatedSymbols,
  ];

  //   Shuffle
  for (let i = passwordArray.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(i + 1);
    [passwordArray[i], passwordArray[j]] = [passwordArray[j], passwordArray[i]];
  }

  return passwordArray.join("");
}

function showAlert(message) {
  const alertBox = document.getElementById("custom-alert");
  alertBox.textContent = message;
  alertBox.classList.add("show");

  // Auto-hide after 2 seconds
  setTimeout(() => {
    alertBox.classList.remove("show");
  }, 2000);
}

generateButton.addEventListener("click", () => {
  let letterCount = parseInt(letterInput.value, 10);
  let numberCount = parseInt(numberInput.value, 10);
  let symbolCount = parseInt(symbolInput.value, 10);

  // Checking for total
  if (letterCount + numberCount + symbolCount !== 15) {
    showAlert("Total input must equal 15!");
    return;
  }

  let password = generatePassword(letterCount, numberCount, symbolCount);

  firstPassword.textContent = password;
  secondPassword.textContent = generatePassword(
    letterCount,
    numberCount,
    symbolCount
  );
});

let passwordBoxes = document.querySelectorAll(".password-box");

passwordBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const text = box.textContent;

    // Only copy if it's an actual password (not placeholder text)
    if (text !== "Password 1" && text !== "Password 2" && text !== "Copied") {
      // copy to clipboard
      navigator.clipboard.writeText(text).then(() => {
        // Optional Feedback
        const originalText = text;
        box.textContent = "Copied";

        // Clear inputs after successful copy
        letterInput.value = "";
        numberInput.value = "";
        symbolInput.value = "";

        setTimeout(() => {
          box.textContent = originalText; // Restore after 1s
        }, 1000);
      });
    }
  });
});
