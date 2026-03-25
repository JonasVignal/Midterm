let rectangles = [];
let faceMesh;
let video;
let faces = [];

let score = 0;

let options = { maxFaces: 1, refineLandmarks: false, flipHorizontal: false };

function preload() {
  faceMesh = ml5.faceMesh(options);
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  video = createCapture(VIDEO);
  video.size(1200, 800);
  video.hide();

  faceMesh.detectStart(video, gotFaces);

  // create rectangles
  for (let i = 0; i < 100; i++) {
    rectangles.push({
      x: random(width),
      y: random(height),
      xdir: random(-2, 2),
      ydir: random(-2, 2),
      size: random(10, 30),
      color: color("#FF69B4"),
    });
  }
}

function draw() {
  background(0);

  push();
  translate(width, 0);
  scale(-1, 1);

  image(video, 0, 0, width, height);
  filter(INVERT);

  let mouthX, mouthY;
  let mouthOpen = 0;

  // --- FACE TRACKING ---
  for (let i = 0; i < faces.length; i++) {
    let face = faces[i];

    let upperLip = face.keypoints[13];
    let lowerLip = face.keypoints[14];

    mouthX = (upperLip.x + lowerLip.x) / 2;
    mouthY = (upperLip.y + lowerLip.y) / 2;

    // detect mouth opening
    mouthOpen = dist(
      upperLip.x, upperLip.y,
      lowerLip.x, lowerLip.y
    );

    // draw face points
    for (let j = 0; j < face.keypoints.length; j++) {
      let keypoint = face.keypoints[j];
      fill(random(255), random(255), random(255));
      noStroke();
      circle(keypoint.x, keypoint.y, 6);
    }
  }

  // --- RECTANGLES ---
  for (let i = rectangles.length - 1; i >= 0; i--) {
    let obj = rectangles[i];

    obj.x += obj.xdir;
    obj.y += obj.ydir;

    // bounce
    if (obj.x > width || obj.x < 0) obj.xdir *= -1;
    if (obj.y > height || obj.y < 0) obj.ydir *= -1;

    // --- COLLISION (ONLY IF FACE EXISTS) ---
    if (mouthX !== undefined && mouthY !== undefined) {

      // OPTIONAL: require mouth to be open
      // if (mouthOpen > 20) {

      if (
        mouthX > obj.x &&
        mouthX < obj.x + obj.size &&
        mouthY > obj.y &&
        mouthY < obj.y + obj.size
      ) {
        rectangles.splice(i, 1);
        score++;
        continue;
      }

      // }
    }

    fill(obj.color);
    noStroke();
    rect(obj.x, obj.y, obj.size, obj.size);
  }

  pop();

  // --- SCORE DISPLAY ---
  fill(255);
  textSize(32);
  textAlign(LEFT, TOP);
  text("Score: " + score, 20, 20);

  // --- RESPAWN FOOD ---
  if (frameCount % 60 === 0) {
    rectangles.push({
      x: random(width),
      y: random(height),
      xdir: random(-2, 2),
      ydir: random(-2, 2),
      size: random(10, 30),
      color: color(random(255), random(255), random(255)),
    });
  }
}

function gotFaces(results) {
  faces = results;
}