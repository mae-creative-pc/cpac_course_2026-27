let SketchModel;
let canvasWidth, canvasHeight;
let strokePath;
let previous_pen = "down";
let x,y;

function setup() {
  canvasHeight = 400;
  canvasWidth = 400;
  canvas = createCanvas(canvasWidth, canvasHeight);
  background(245);
  canvas.hide();
  SketchModel = ml5.sketchRNN("crabrabbitfacepig", modelReady);

  let button = createButton("generate");
  button.position(20, 120);
  button.mousePressed(generateDrawing);
}

function modelReady() {
  canvas.show();
  select("#status").html("Model ready!");
  
}

function generateDrawing() {
  // clear the canvas when we generate a new drawing
  background(245);
  // location of our first pen stroke
  x = canvasWidth/2;
  y = canvasHeight/2;
  SketchModel.reset();
  SketchModel.generate(gotStroke);
}

function gotStroke(err, s) {
  if(err){
    console.log(err);
  }else{
    strokePath = s;
    console.log(strokePath)
  }
}

function draw() {
  // If SketchRNN has something new to draw
  if (strokePath) {
    // If the pen is down, draw a line
    if (previous_pen == "down") {
      // stroke(, , );  // add color
      // strokeWeight();   // add weight
      // line(, , , );  // draw line
    }
    // Move the pen
    //x += strokePath.dx; // move pen along x
    //y += strokePath.dy; // move pen along y
    // The pen state refers to the next stroke
    previous_pen = strokePath.pen;

    // If the model is still generating
    if (strokePath.pen != "end") {
      //strokePath = null; 
      //.... // continue drawing!
    } else {
      //... // end drawing step.
    }
  }
}
