const frames = ["assets/Frame 1.svg", "assets/Frame 2.svg"];
let currentFrame = 0;

const frameImg = document.getElementById("camera-frame");

frameImg.addEventListener("click", () => {
  currentFrame = (currentFrame + 1) % frames.length;
  frameImg.src = frames[currentFrame];
});