/*
Gabriella Shawn
shawn.g@northeastern.edu
ARTG2262
Assignment 6
Drawing Machine

this drawing machine allows the user to create unique artworks through mouse pressed and key pressed interactivity. users can switch through the colors of the rainbow, as well as clear and save their drawings.

*/

let showInstructions = true;
let brushSize = 8;
let brushColor;

function setup() {
  createCanvas(600, 400);
  background(255);
  brushColor = color(0);
  
  //random title positioning
  textAlign(CENTER,CENTER);
  push();
  translate(random(150, 350), random(150, 150));
  rotate(random(-0.3, 0.3));
  textSize(60);
  fill(0);
  text("drawing machine",0, 0);
  pop();
  
  //instructions
  textAlign(LEFT,CENTER);
  textSize(18);
  fill(100);
  text("click and drag to draw",30,300);
  text("click to start", 30, 325);
  
  textAlign(RIGHT,CENTER);
  text("r o y g b p keys", 450, 300);
  text("to change color", 450, 320);
  text("c to clear", 550, 300);
  text("s to save", 550, 325);
}

function draw() {
  if(showInstructions){
    return;
  }
  if (mouseIsPressed){
    stroke(brushColor);
    strokeWeight(brushSize);
    line(pmouseX,pmouseY,mouseX,mouseY);
  }
}

function mousePressed(){
  if(showInstructions){
    showInstructions=false;
    background(255);
    return;
  }
}

function keyPressed(){
  //color changers
  if (key === 'r'){
    brushColor = color(209,0,42);
  }
  if (key === 'o'){
    brushColor = color(209,77,0);
  }
  if (key === 'y'){
    brushColor = color(255,208,0);
  }
  if (key === 'g'){
    brushColor = color(48,179,0);
  }
  if (key === 'b'){
    brushColor = color(0,42,179);
  }
  if (key === 'p'){
    brushColor = color(110,0,179);
  }
  //save and clear features
  if (key === 's'){
    saveCanvas("artwork","png")
  }
  if (key === 'c'){
    background(255)
  }
}