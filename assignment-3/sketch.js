/*
Gabriella Shawn
shawn.g@northeastern.edu
ARTG 2262
Lab 06, Assignment 3
*/

function setup() {
  createCanvas(400, 600);
  background(79,95,238);
  console.log("set up runs once");
}

function draw() {
  
  //behind hair
  noStroke();
  fill(255,231,164);
  rect(150,200,100,400);
  
  //face and neck
  fill(249,198,140);
  strokeWeight(0);
  rect(190,250,20,40);
  circle(200,205,125);
  triangle(150,290,250,290,200,350);
  triangle(150,295,250,295,200,400);
  triangle(200,350,160,400,240,400);
  circle(150,304,30);
  circle(250,304,30);
  quad(135, 304, 160, 304, 155, 370, 140, 370);
  quad(265, 304, 240, 304, 245, 370, 260, 370);
  quad(140,370,155,370,170,460,160,460);
  quad(260,370,245,370,230,460,240,460);
  
  //lips
  fill(179,21,68);
  arc(200,245,20,20,PI,0);
  fill(191,26,76);
  arc(200,245,20,10,0,PI);
  
  //eyes
  noFill();
  stroke(0);
  strokeWeight(2);
  arc(175,210,17,5,0,PI);
  arc(225,210,17,5,0,PI);
  line(166,210,162,212);
  line(170,212,168,216);
  line(234, 210, 238, 212);
  line(230, 212, 232, 216);
  
  //brows
  fill(228,188,109);
  noStroke();
  quad(160,200,170,196,181,196,183,200);
  quad(240, 200, 230, 196, 219, 196, 217, 200);
  
  //nose
  noFill();
  stroke(236,183,122);
  arc(200,225,10,7,0,PI);
  
  //dress
  fill(0);
  stroke(0);
  strokeWeight(3);
  line(170,290,173,315);
  line(230, 290, 227, 315);
  strokeWeight(0);
  circle(180,330,40);
  circle(220, 330, 40);
  rect(170,320,60,20);
  triangle(160,330,240,330,200,400);
  triangle(200,350,160,400,240,400);
  
  //hair
  noStroke();
  fill(255,231,164);
  ellipse(225,150,110,70);
  circle(150,150,60);
  ellipse(200,130,185,80);
  ellipse(130,200,50,100);
  ellipse(270,200,50,100);
  ellipse(115,220,40,200);
  ellipse(285,220,40,200);
  arc(150,280,100,300,HALF_PI, PI + HALF_PI);
  arc(250, 280, 100, 300, -HALF_PI, HALF_PI);
  curve(50,50,105,180,295,180,350,50);
  
  //box
  fill(179,21,68);
  strokeWeight(0);
  rect(50,400,300,200);
  
  //lid
  fill(191,26,76);
  rect(45,395,310,60)
  
  //ribbon
  fill(250,165,36);
  quad(80,395,120,395,125,600,90,600)
  fill(235,155,38);
  rect(50,500,300,40)
  
}

