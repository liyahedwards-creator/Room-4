console.log("Preload running...");

// loop through all the content you want to preload
var images = [];
function preload() {
  for (var i = 0; i < arguments.length; i++) {
    images[i] = new Image();
    images[i].src = preload.arguments[i];
  }
}

// images and sounds
preload(
  "images/HandUnit1.webp",
  "images/Handy.png",
  "images/Ennard.png",
  "sounds/alarm.mp3",
  "images/emptyHandUnit.png",
  "images/Deactivate.png",
  "sounds/right_answer.mp3",
  "sounds/wrong_answer.mp3"
);
