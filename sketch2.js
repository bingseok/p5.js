function setup() {
  createCanvas(600, 400);
  noLoop();
}

function draw() {
  background(220, 235, 255);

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

  triangle(260, 155, 280, 165, 265, 175);
  triangle(320, 160, 340, 170, 330, 180);

  stroke(30);
  strokeWeight(3);
  line(240, 160, 275, 158);
  line(325, 158, 360, 160);

  stroke(0);
  strokeWeight(1);
  fill(255);
  ellipse(260, 175, 35, 22);
  ellipse(340, 175, 35, 22);

  fill(30);
  ellipse(260, 175, 12, 12);
  ellipse(340, 175, 12, 12);

  fill(255);
  noStroke();
  ellipse(256, 171, 4, 4);
  ellipse(336, 171, 4, 4);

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

  stroke(180, 60, 80);
  strokeWeight(2);
  noFill();
  arc(300, 235, 60, 30, 0, PI);

  noStroke();
  fill(240, 140, 150, 120);
  arc(300, 238, 58, 18, 0, PI, CHORD);

  fill(255, 170, 170, 120);
  ellipse(255, 205, 30, 18);
  ellipse(345, 205, 30, 18);

  fill(0);
  textSize(28);
  textStyle(BOLD);
  text("김민석", 20, 40);
}
