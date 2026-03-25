let sound;

function preload(){
  sound = loadSound("Shake It Off.mp3");
}

let numCols = 100,
  numRows = 100;
let w, h;

function setup() {
  createCanvas(1200, 800);

  w = width / numCols;
  h = height / numRows;
sound.play();
  
}

function draw() {
 // background(220); unleash it and it changes completely

  let rater = map(mouseX, 0,width,0,1);
  sound.rate(rater)

  for (let x = 0; x < numCols; x++) {
    for (let y = 0; y < numRows; y++) {
      
      let g = map(x, 0,numCols, 0, 255);
       let b = map(x, 0,numCols, 255, 0);
       let r = map(y, 0, numRows, 0,255);
      
      if (
        w * x < mouseX &&
        w * (x + 1) > mouseX &&
        h * y < mouseY &&
        h * (y + 1) > mouseY
      ) 
      {
        fill(r,g,b);
      }

      circle(w * x, h * y, w);
    }
     for(let i = 0; i<50; i++){
       noFill()
       
     rect(random(width), random(height), 1, 11)
  }
  }
}
