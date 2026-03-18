/*
Gabriella Shawn
shawn.g@northeastern.edu
ARTG2262
Assignment 4
Fabric Design
*/

let countX = 16
let countY = 16

let color1;
let color2;
let color3;
let backgroundColor;

let shapeSize = 50;
let innerShapeSize = 64;

function setup() {
  let canvas = createCanvas(1024, 1024);
  color1 = color(132, 0, 50);
  color2 = color(229, 149, 0);
  backgroundColor = color(0, 38, 66);
  
  background(backgroundColor);
  
  let spacingX = 64
  let spacingY = 64
  
  for (let i = 0; i < countX; i++){
    for (let j = 0; j < countY; j++){
      
      let x = i * spacingX + spacingX / 2
      let y = j * spacingY + spacingY / 2
      
      if((i + j) % 2 === 0){
      
      stroke(color2);
      strokeWeight(6);
        
      fill(color1);
      quad(x,y - shapeSize/2,x + shapeSize/2, y,x,y + shapeSize/2, x - shapeSize/2, y);
    
      line(x - innerShapeSize/2, y -     innerShapeSize/2, x + innerShapeSize/2, y + innerShapeSize/2);
      line(x + innerShapeSize/2, y - innerShapeSize/2, x - innerShapeSize/2, y + innerShapeSize/2);
        
        
      }
    }
  }
}