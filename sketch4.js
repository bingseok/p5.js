let t = 0;

function setup() {
  createCanvas(600, 400);
  colorMode(HSB, 360, 100, 100);
  angleMode(DEGREES);
}

function draw() {
  background(230, 20, 95);
  t = frameCount;

  fill(20);
  textSize(18);
  text("김민석", 10, 25);

  let move1 = sin(t * 0.02) * 25;
  let c1 = color(200, 80, 90);
  let c2 = color(330, 80, 90);
  let mix = lerpColor(c1, c2, (sin(t * 0.01) + 1) / 2);

  noStroke();
  fill(mix);
  ellipse(450 + move1, 200, 300, 300);

  let s1 = 200 + sin(t * 0.03) * 40;
  fill(20, 70, 95, 0.7);
  ellipse(150, 200, s1, s1);

  push();
  translate(320, 200);
  rotate(t * 0.3);
  fill((t * 0.5) % 360, 70, 80);
  rectMode(CENTER);
  rect(0, 0, 140, 160);
  pop();

  let dy = sin(t * 0.04) * 20;
  fill(55, 90, 95);
  triangle(300, 50 + dy, 400, 180 + dy, 200, 180 + dy);

  let ss1 = 60 + sin(t * 0.05) * 15;
  let ss2 = 70 + cos(t * 0.05) * 15;

  fill(160, 80, 90);
  ellipse(260, 260, ss1, ss1);

  fill(320, 80, 90);
  ellipse(340, 260, ss2, ss2);

  let off = sin(t * 0.03) * 20;
  stroke((t * 1.5) % 360, 80, 70);
  strokeWeight(5);
  line(50 - off, 350, 550 + off, 50);

  noStroke();
}
