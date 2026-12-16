// variables keep our code short
var pin = document.getElementById("pink");
var blu = document.getElementById("blue");
var pur = document.getElementById("purple");
var yell = document.getElementById("yellow");
var gre = document.getElementById("green");
var red = document.getElementById("red");
var scooOut = document.getElementById("scooOut");
var locked = false;
var alarmSound;
var backgroundfan = new Audio("sounds/fan.mp3");
var thirdSound = new Audio("sounds/speak.mp3");
var alarmSound = new Audio("sounds/alarm.mp3");

var correctAnswers = [pur, blu, pin];
var button_Input = [];
var clicks = 0;

var barHeightString;
var barHeightStringPercentage;
var bar = document.getElementById("mybar");
var myTimer = document.getElementById("time");
var boostTimer;
var opacity = 0;

function showHint() {
  document.getElementById("hintText").style.display = "block";
}

function home() {
  window.location.href = "https://liyahedwards-creator.github.io/Good-End/";
}

var opacity = 0;

function startEnnardFade() {
  var ennard = document.getElementById("enn");

  ennard.style.opacity = "0";
  ennard.offsetHeight; // force reflow so the transition starts from 0

  ennard.style.transition = "opacity 30s linear";
  ennard.style.opacity = "0.8";

  setTimeout(function () {
    ennard.style.transition = "opacity 20s linear";
    ennard.style.opacity = "0";
  }, 30000);
}

function hideModal() {
  document.getElementById("myModal").style.display = "none";
  document.getElementById("hunit").style.display = "block";
}


function hideModal2() {
  alarmSound.volume = 0.2;
  alarmSound.play();
  backgroundfan.play();

  document.getElementById("myModal2").style.display = "none";

  thirdSound.currentTime = 0;
  thirdSound.play();

  thirdSound.onended = function () {
    if (gameWon) {
      return;
    }

    document.body.innerHTML = "";

    var gameOver = document.createElement("img");
    gameOver.src = "images/scooped1.gif";
    gameOver.style.width = "100vw";
    gameOver.style.height = "100vh";
    gameOver.style.maxWidth = "none";
    gameOver.style.maxHeight = "none";
    gameOver.style.objectFit = "fill";
    gameOver.className = "no-click";

    document.body.appendChild(gameOver);

    setTimeout(function () {
      var gameOverSound = new Audio("sounds/fnaf_scooper_sound.mp3");

      gameOverSound.play();

      gameOverSound.addEventListener("ended", function () {
        if (alarmSound) {
          alarmSound.pause();
          alarmSound.currentTime = 0;
        }

        document.body.innerHTML = "";

        var finalGameOver = document.createElement("img");
        finalGameOver.src = "images/SLGameOver.gif";
        finalGameOver.style.width = "100vw";
        finalGameOver.style.height = "100vh";
        finalGameOver.style.maxWidth = "none";
        finalGameOver.style.maxHeight = "none";
        finalGameOver.style.objectFit = "fill";
        finalGameOver.className = "no-click";

        document.body.appendChild(finalGameOver);
      });
    }, 1050);
  };
}


function openModal() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("hunit").style.display = "none";
}

function openModal2() {
  document.getElementById("myModal").style.display = "none";
  document.getElementById("myModal3").style.display = "flex";
  document.getElementById("hunit").style.display = "none";
}

function hideModal3() {
  document.getElementById("myModal3").style.display = "none";
  document.getElementById("hunit").style.display = "block";
}

function buttClicked(e) {
  // Prevent clicking while the game is locked
  if (locked) {
    return;
  }

  // Prevent clicking the same button twice
  if (button_Input.includes(e)) {
    return;
  }

  // Prevent clicking buttons that are already matched
  if (e.classList.contains("translucent")) {
    return;
  }

  // Add the glow effect when clicked
  e.classList.add("right");
  e.classList.remove("press-effect");

  // Store the clicked button
  button_Input.push(e);

  // Update click counter
  clicks = button_Input.length;

  console.log(button_Input);

  // Check the sequence after 3 clicks
  checkMatch();
}
function incorrectClick(e) {
  e.classList.add("wrong");

  document.getElementById("wrongg").play();

  setTimeout(function () {
    e.classList.remove("wrong");
  }, 1500);
}

function clickCounter() {
  console.log("click!");
  clicks = clicks + 1;
}

function checkMatch() {
  // Check after 3 button clicks
  if (button_Input.length === 3) {
    locked = true;

    // Compare the selected buttons to the correct sequence
    let isCorrect = button_Input.every(function (button, index) {
      return button === correctAnswers[index];
    });

    if (isCorrect) {
      // Play correct sound
      document.getElementById("rightt").play();

      // Keep the buttons glowing
      button_Input.forEach(function (button) {
        button.classList.add("translucent");
      });

      openModal2();
      document.getElementById("hunit").setAttribute("onclick", "openModal2()");
    } else {
      button_Input.forEach(function (button) {
        incorrectClick(button);
        button.classList.remove("right");
        button.classList.add("press-effect");
      });

      // Reset the inputs
      button_Input = [];
      clicks = 0;

      // Unlock after the error effect
      setTimeout(function () {
        locked = false;
      }, 1500);
    }
  }
}

var gameWon = false;

function winGame() {
  if (gameWon) {
    return;
  }

  gameWon = true;
  stopBoost();

  clearTimeout(gameOverTimer);

  document.getElementById("myModal3").style.display = "none";

  if (alarmSound) {
    alarmSound.pause();
    alarmSound.currentTime = 0;
  }
  if (thirdSound) {
    thirdSound.pause();
    thirdSound.currentTime = 0;
  }

  scooOut.play().catch(function (error) {
    console.log("ScooOut audio failed:", error);
  });

  document.getElementById("continueButton").style.display = "block";
}
// Set initial width
document.getElementById("mybar").style.width = "55%";

function drain() {
  if (gameWon) return;

  var h = document.getElementById("mybar").style.width;
  var hAsNum = parseInt(h, 10);

  if (hAsNum >= 100) {
    winGame();
    return;
  }

  if (hAsNum > 0) {
    hAsNum -= 1;

    var hAsPercent = hAsNum + "%";

    document.getElementById("mybar").style.width = hAsPercent;

    if (hAsNum >= 30) {
      document.getElementById("mybar").style.backgroundColor = "green";
    } else if (hAsNum >= 10) {
      document.getElementById("mybar").style.backgroundColor = "yellow";
    } else if (hAsNum > 0) {
      document.getElementById("mybar").style.backgroundColor = "red";
    }
  }

  // Keep the draining timer running, even at 0%
  setTimeout(drain, 200);
}

function boost() {
  if (gameWon) return;

  var h = document.getElementById("mybar").style.width;
  var hAsNum = parseInt(h, 10);

  hAsNum += 5;

  if (hAsNum >= 100) {
    hAsNum = 100;
  }

  var hAsPercent = hAsNum.toString().concat("%");

  console.log("Boost to " + hAsPercent);
  document.getElementById("mybar").style.width = hAsPercent;

  if (hAsNum >= 100) {
    winGame();
  }
}

// Hold button to boost
var boostTimer;

function startBoost() {
  if (!boostTimer) {
    boost();
    boostTimer = setInterval(boost, 200);
  }
}
function stopBoost() {
  clearInterval(boostTimer);
  boostTimer = null;
}

drain();

backgroundfan.addEventListener("ended", function () {
  document.getElementById("darkOverlay").style.opacity = "0.6";
});
startEnnardFade();
