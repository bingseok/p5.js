function setup() {
  createCanvas(600, 400);
  background(240);

  fill(20);
  textSize(18);
  text("김민석", 10, 25);

  noStroke();
  fill(180, 200, 255, 180);
  ellipse(450, 200, 300, 300);

  fill(255, 150, 120, 180);
  ellipse(150, 200, 200, 200);

  fill(80, 80, 200, 200);
  rect(250, 120, 140, 160);

  fill(255, 230, 120, 200);
  triangle(300, 50, 400, 180, 200, 180);

  fill(100, 255, 200, 200);
  ellipse(260, 260, 60, 60);

  fill(255, 100, 220, 200);
  ellipse(340, 260, 70, 70);

  stroke(60, 60, 80, 180);
  strokeWeight(5);
  line(50, 350, 550, 50);
}
