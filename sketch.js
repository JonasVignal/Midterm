// -----------------------------
// NEWTONS CRADLE VARIABLES
// -----------------------------

let balls = [];
let anchors = [];
let ropeLength = 120;
let spacing = 36;

let pages = [
  "page1.html",
  "page2.html",
  "page3.html",
  "page4.html"
];

// -----------------------------
// NEON SIGN VARIABLES
// -----------------------------

let cordTop;
let cordBottom;
let pulling = false;

let blinkCount = 0;
let blinkState = false;
let lastBlinkTime = 0;
let neonOn = false;
let startBlink = false;

let switchSound;

let colors = [];
let baseCordY = 450;


// -----------------------------
// PRELOAD
// -----------------------------

function preload(){
  soundFormats('mp3');
  switchSound = loadSound("kick.mp3");
  
}


// -----------------------------
// SETUP
// -----------------------------

function setup() {

  createCanvas(1200,800);
  sliderRate = createSlider (0, 1, 0.6, 0.01);
  sound = loadSound("newton.mp3", loaded);

  textAlign(CENTER,CENTER);
  textSize(80);

  // neon cord
  cordTop = createVector(940,420);
  baseCordY = 550;
  cordBottom = createVector(940,baseCordY);

  colors = [
    color(255,70,200),
    color(0,255,255),
    color(255,220,0),
    color(120,255,150),
    color(255,120,120)
  ];

  // cradle anchors
  let startX = width/2 - spacing*1.5;

  for(let i=0;i<4;i++){

    anchors[i] = createVector(startX + i*spacing,80);

    balls[i] = {
      angle:0,
      velocity:0,
      radius:18
    };
    balls[0].angle = -0.7;
    


// start cradle swinging
balls[0].angle = -0.7;
  }

}


// -----------------------------
// DRAW LOOP
// -----------------------------

function draw(){

  background(20);
sound.rate(sliderRate.value());
  drawCradle();

  drawCord();
drawPullHint();
drawText();
  drawBallsPress();

  if(startBlink && !neonOn){
    blinkNeon();
  }

}


// -----------------------------
// NEWTONS CRADLE
// -----------------------------

function drawCradle(){

  stroke(200);
  strokeWeight(2);

  for(let i=0;i<balls.length;i++){

    let b = balls[i];
    let a = anchors[i];

    // pendulum physics
   b.velocity += -0.01 * sin(b.angle);
b.velocity *= 0.999;
b.angle += b.velocity;

// limit swing to 90 degrees
let maxAngle = HALF_PI;

if(b.angle > maxAngle){
  b.angle = maxAngle;
  b.velocity *= -0.3;
}

if(b.angle < -maxAngle){
  b.angle = -maxAngle;
  b.velocity *= -0.3;
}

    let x = a.x + sin(b.angle)*ropeLength;
    let y = a.y + cos(b.angle)*ropeLength;

    line(a.x,a.y,x,y);

    drawChromeBall(x,y,b.radius);

  }

  cradleCollision();

}


// -----------------------------
// BALL COLLISIONS
// -----------------------------

function cradleCollision(){

  let diameter = 36;

  for(let i = 0; i < balls.length-1; i++){

    let b1 = balls[i];
    let b2 = balls[i+1];

    let x1 = anchors[i].x + sin(b1.angle)*ropeLength;
    let x2 = anchors[i+1].x + sin(b2.angle)*ropeLength;

    let distX = x2 - x1;

    if(abs(distX) < diameter){

      // push balls apart
      let overlap = diameter - abs(distX);
      let correction = overlap * 0.5;

      if(distX > 0){
        b1.angle -= correction/ropeLength;
        b2.angle += correction/ropeLength;
      }else{
        b1.angle += correction/ropeLength;
        b2.angle -= correction/ropeLength;
      }

      // swap velocities
      let temp = b1.velocity;
      b1.velocity = b2.velocity;
      b2.velocity = temp;

    }

  }

}
// -----------------------------
// CHROME BALL
// -----------------------------

function drawChromeBall(x,y,r){

  push();

  noStroke();

  // chrome gradient illusion
  for(let i=r;i>0;i--){

    let inter = map(i,0,r,0,1);
    let c = lerpColor(color(240),color(120),inter);

    fill(c);
    circle(x,y,i*2);

  }

  // highlight
  fill(255,200);
  circle(x-r/3,y-r/3,r*0.6);

  pop();

}


// -----------------------------
// NEON TEXT
// -----------------------------

function drawText(){

  let name="Jonas Vignal-Olsen";

  if(!blinkState && !neonOn){

    fill(20);
    text(name,width/2,height/2);
    return;

  }

  let totalWidth = textWidth(name);
  let startX = width/2 - totalWidth/2;

  for(let i=0;i<name.length;i++){

    let c = colors[i % colors.length];
    let x = startX + textWidth(name.substring(0,i));

    drawNeonLetter(
      name[i],
      x + textWidth(name[i])/2,
      height/2,
      c
    );

  }

}


// -----------------------------
// NEON LETTER
// -----------------------------

function drawNeonLetter(letter,x,y,c){

  push();

  if(neonOn || blinkState){

    for(let i=0;i<3;i++){

      drawingContext.shadowBlur = 40 + i*20;
      drawingContext.shadowColor = c;

      fill(c);
      text(letter,x,y);

    }

    drawingContext.shadowBlur = 20;
    fill(255);
    text(letter,x,y);

  }
  else{

    drawingContext.shadowBlur=0;
    fill(60);
    text(letter,x,y);

  }

  pop();

}


// -----------------------------
// NEON BLINK
// -----------------------------

function blinkNeon(){

  if(millis()-lastBlinkTime > random(120,320)){

    blinkState=!blinkState;
    lastBlinkTime=millis();

    if(!blinkState) blinkCount++;

    if(blinkCount>=3){

      neonOn=true;
      blinkState=true;

    }

  }

}


// -----------------------------
// CORD
// -----------------------------

function drawCord(){

  stroke(230);
  strokeWeight(3);

  if(pulling){

    let target = constrain(mouseY,baseCordY,baseCordY+120);
    cordBottom.y = lerp(cordBottom.y,target,0.3);

  }
  else{

    cordBottom.y = lerp(cordBottom.y,baseCordY,0.15);

  }

  line(cordTop.x,cordTop.y,cordBottom.x,cordBottom.y);

  noStroke();
  fill(255,190,210);
  circle(cordBottom.x,cordBottom.y,20);

}


// -----------------------------
// MOUSE
// -----------------------------

function mousePressed(){

  userStartAudio();

  // cradle interaction
  for(let i=0;i<balls.length;i++){

    let x = anchors[i].x + sin(balls[i].angle)*ropeLength;
    let y = anchors[i].y + cos(balls[i].angle)*ropeLength;

    if(dist(mouseX,mouseY,x,y)<20){

      balls[i].velocity = -0.25;

      window.location.href = pages[i];

    }

  }

  if(dist(mouseX,mouseY,cordBottom.x,cordBottom.y)<20){
    pulling=true;
  }

}
function loaded(){
  sound.loop();
}

function mouseReleased(){

  if(pulling && cordBottom.y > baseCordY+40){

    startBlink=true;
    blinkState=true;
    lastBlinkTime=millis();

    if(!switchSound.isPlaying()){
      switchSound.play();
    }

  }

  pulling=false;

}

function drawPullHint(){

  if(dist(mouseX,mouseY,cordBottom.x,cordBottom.y) < 40){

    push();

    rectMode(CENTER);

    fill(0,180);
    stroke(255);
    strokeWeight(2);
    rect(cordBottom.x, cordBottom.y - 50, 90, 35, 8);

    noStroke();
    fill(255);
    textSize(18);
    text("Pull!", cordBottom.x, cordBottom.y - 50);

    pop();
  }

}

function drawBallsPress(){

  for(let i = 0; i < balls.length; i++){

    let x = anchors[i].x + sin(balls[i].angle) * ropeLength;
    let y = anchors[i].y + cos(balls[i].angle) * ropeLength;

    if(dist(mouseX, mouseY, x, y) < 30){

      push();

      rectMode(CENTER);

      fill(0,180);
      stroke(255);
      strokeWeight(2);
      rect(x, y - 50, 90, 35, 8);

      noStroke();
      fill(255);
      textSize(18);
      text("Press!", x, y - 50);

      pop();

    }

  }

}