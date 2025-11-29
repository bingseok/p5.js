let charOffsetX = 0;
let charOffsetY = 0;
let isHappy = true;
let isWink = false;
let useAltBg = false;

function setup() {
  createCanvas(600, 400);
  frameRate(20);
}

function draw() {
  if (useAltBg) {
    background(200, 230, 255);
  } else {
    background(220, 235, 255);
  }

  let bob = sin(frameCount * 0.1) * 3;

  let eyeMoveX = map(mouseX, 0, width, -4, 4);
  let eyeMoveY = map(mouseY, 0, height, -3, 3);

  push();
  translate(charOffsetX, charOffsetY + bob);

  noStroke();
  fill(255, 220, 190);
  rect(280, 240, 40, 50, 10);

  fill(60, 120, 230);
  rect(230, 270, 140, 90, 30);

  fill(255, 220, 190);
  ellipse(300, 180, 160, 190);

  beginShape();
  vertex(230, 190);
  vertex(370, 190);
  vertex(340, 255);
  vertex(260, 255);
  endShape(CLOSE);

  fill(255, 220, 190);
  ellipse(220, 190, 25, 40);
  ellipse(380, 190, 25, 40);

  fill(30);
  noStroke();
  arc(300, 150, 180, 170, PI, 0, CHORD);
  arc(300, 165, 170, 140, PI, TWO_PI, CHORD);

  stroke(30);
  strokeWeight(3);
  line(240, 160, 275, 158);
  line(325, 158, 360, 160);

  stroke(0);
  strokeWeight(1);
  fill(255);
  ellipse(260, 175, 35, 22);

  if (!isWink) {
    ellipse(340, 175, 35, 22);
  } else {
    line(325, 175, 355, 175);
  }

  fill(30);
  ellipse(260 + eyeMoveX, 175 + eyeMoveY, 12, 12);
  if (!isWink) {
    ellipse(340 + eyeMoveX, 175 + eyeMoveY, 12, 12);
  }

  fill(255);
  noStroke();
  ellipse(256 + eyeMoveX * 0.5, 171 + eyeMoveY * 0.5, 4, 4);
  if (!isWink) {
    ellipse(336 + eyeMoveX * 0.5, 171 + eyeMoveY * 0.5, 4, 4);
  }

  fill(245, 210, 185);
  stroke(200, 170, 150);
  strokeWeight(1.5);
  beginShape();
  vertex(300, 175);
  vertex(292, 205);
  vertex(302, 215);
  endShape(CLOSE);

  noStroke();
  fill(245, 210, 185);
  ellipse(300, 214, 18, 8);

  if (isHappy) {
    stroke(180, 60, 80);
    strokeWeight(2);
    noFill();
    arc(300, 235, 60, 30, 0, PI);
  } else {
    stroke(80, 40, 50);
    strokeWeight(2);
    noFill();
    arc(300, 240, 50, 20, PI, TWO_PI);
  }

  noStroke();
  if (isHappy) {
    fill(240, 140, 150, 120);
    arc(300, 238, 58, 18, 0, PI, CHORD);
  }

  fill(255, 170, 170, 120);
  ellipse(255, 205, 30, 18);
  ellipse(345, 205, 30, 18);

  pop();

  fill(0);
  textSize(28);
  textStyle(BOLD);
  text("김민석", 20, 40);
}

function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    charOffsetX -= 10;
  } else if (keyCode === RIGHT_ARROW) {
    charOffsetX += 10;
  } else if (keyCode === UP_ARROW) {
    charOffsetY -= 10;
  } else if (keyCode === DOWN_ARROW) {
    charOffsetY += 10;
  }

  if (key === 'h' || key === 'H') {
    isHappy = !isHappy;
  }

  if (key === 'g' || key === 'G') {
    saveGif('my_character_gif', 10);
  }
}

function mousePressed() {
  isWink = !isWink;
  useAltBg = !useAltBg;
}
