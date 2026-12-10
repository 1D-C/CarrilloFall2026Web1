let bgImage;
let bgImages = [];
let cursorImage;
let fire;


async function setup() {
  createCanvas(windowWidth, windowHeight);

  // Load background images
  bgImages[0] = await loadImage('images/background13.jpg');
  bgImages[1] = await loadImage('images/backs1.jpg');
  bgImages[2] = await loadImage('images/backs2.jpg');
  bgImages[3] = await loadImage('images/Little-big-planet-background.webp');
    bgImages[4] = await loadImage('images/backs5.webp');
      bgImages[5] = await loadImage('images/backs4.jpg');


  fire = await loadImage('images/fire.webp')

  // Load custom cursor
  cursorImage = await loadImage('images/cursor.png');

  // Pick random starting background
  bgImage = random(bgImages);

  // Hide default cursor
  noCursor();

 let btn = createImg('images/fire.webp', 'Change background');

btn.position(10, 10);
btn.size(100, 100);

btn.mousePressed(() => {
    bgImage = random(bgImages);
});

  
}

function draw() {
  // Background image fills the screen
  image(bgImage, 0, 0, width, height);

  // Custom cursor
  image(cursorImage, mouseX, mouseY, 32, 32);
}

// Resize canvas when browser changes size
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}