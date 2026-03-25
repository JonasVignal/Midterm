class neonCircle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    
    this.baseRadius = random(10, 30);
    this.noiseOffset = random(1000);
    this.noiseSpeed = 0.008;
    this.noiseAmount = 8;
   
    this.neonColors = [
      color(57, 255, 20),
      color(255, 20, 147),
      color(0, 255, 255),
      color(255, 255, 0),
      color(255, 0, 255)
    ];
    
    this.col = random(this.neonColors);
    
    this.xV = random(-4, 4);
    this.yV = random(-4, 4);
  }

  display() {
    push();
    translate(this.x, this.y);
    noFill();

    // Glow layers
    for (let g = 18; g > 0; g -= 4) {
      stroke(red(this.col), green(this.col), blue(this.col), 35);
      strokeWeight(g);
      this.drawSmoothBlob();
    }

    stroke(this.col);
    strokeWeight(2.5);
    this.drawSmoothBlob();

    pop();
  }

  drawSmoothBlob() {
    beginShape();

    let firstX, firstY;

    for (let a = 0; a <= 360; a += 2) {
      let noiseX = cos(a) * 0.8 + this.noiseOffset;
      let noiseY = sin(a) * 0.8 + this.noiseOffset;
      
      let n = noise(noiseX, noiseY);
      let offset = map(n, 0, 1, -this.noiseAmount, this.noiseAmount);
      
      let r = this.baseRadius + offset;
      
      let x = r * cos(a);
      let y = r * sin(a);

      if (a === 0) {
        firstX = x;
        firstY = y;
      }

      curveVertex(x, y);
    }

    curveVertex(firstX, firstY);
    endShape(CLOSE);
  }

  move() {
    this.x += this.xV;
    this.y += this.yV;

    this.noiseOffset += this.noiseSpeed;

    // Wall bounce
    if (this.x + this.baseRadius > width) {
      this.x = width - this.baseRadius;
      this.xV *= -1;
    }

    if (this.x - this.baseRadius < 0) {
      this.x = this.baseRadius;
      this.xV *= -1;
    }

    if (this.y + this.baseRadius > height) {
      this.y = height - this.baseRadius;
      this.yV *= -1;
    }

    if (this.y - this.baseRadius < 0) {
      this.y = this.baseRadius;
      this.yV *= -1;
    }
  }
}

let neonCircles = [];

function setup() {
  createCanvas(1200, 800);
  angleMode(DEGREES);
  background(0);
}

function draw() {
  background(0);

  // Move first
  for (let i = 0; i < neonCircles.length; i++) {
    neonCircles[i].move();
  }

  // Then handle collisions
  handleCollisions();

  // Then display
  for (let i = 0; i < neonCircles.length; i++) {
    neonCircles[i].display();
  }
}

function handleCollisions() {
  for (let i = 0; i < neonCircles.length; i++) {
    for (let j = i + 1; j < neonCircles.length; j++) {
      
      let c1 = neonCircles[i];
      let c2 = neonCircles[j];
      
      let dx = c2.x - c1.x;
      let dy = c2.y - c1.y;
      let distance = sqrt(dx * dx + dy * dy);
      
      let minDist = c1.baseRadius + c2.baseRadius;
      
      if (distance < minDist) {
        
        // Push apart
        let overlap = minDist - distance;
        let angle = atan2(dy, dx);
        
        let moveX = cos(angle) * overlap / 2;
        let moveY = sin(angle) * overlap / 2;
        
        c1.x -= moveX;
        c1.y -= moveY;
        c2.x += moveX;
        c2.y += moveY;
        
        // Swap velocities (elastic bounce)
        let tempX = c1.xV;
        let tempY = c1.yV;
        
        c1.xV = c2.xV;
        c1.yV = c2.yV;
        
        c2.xV = tempX;
        c2.yV = tempY;
      }
    }
  }
}

function mouseDragged() {
  neonCircles.push(new neonCircle(mouseX, mouseY));
}
