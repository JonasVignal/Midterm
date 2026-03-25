let numCols = 15;
let w;
let trainX = -450; 
let speed = 2;

let waiting = false;
let waitStart = 0;

let trainSound;

function preload() {
  trainSound = loadSound('train.mp3');
}

function setup() {
  createCanvas(1000, 400);
  w = width / numCols;

  // Start looping sound
  trainSound.loop();
}

function draw() {
  background(220);

  // Platforms
  noStroke();
  fill("brown");
  rect(10, 30, 1000, 100);
  rect(10, 380, 1000, 200);

  let fourthColumnX = w * 6;

  // Train
  push();
  translate(trainX, 0);

  fill(120);
  rect(0, 100, 400, 250, 20, 10, 20, 10);

  let windowOffsets = [20, 100, 180, 260, 340];

  for (let offset of windowOffsets) {
    if (trainX + offset > fourthColumnX) {
      fill('yellow');
    } else {
      fill(255);
    }
    rect(offset, 120, 60, 100, 5);
  }

  fill(120);
  for (let i = 50; i <= 350; i += 100) {
    circle(i, 350, 40);
  }

  pop();

  // Columns
  for (let i = 0; i < numCols; i += 2) {
    fill(40, 30, 30);
    rect(w * i, 0, w, height);
  }

  if (!waiting) {
    trainX += speed;
  }

  if (!waiting && trainX > width) {
    waiting = true;
    waitStart = millis();
  }

  if (waiting && millis() - waitStart > 2000) {
    trainX = -450;
    waiting = false;
  }
}