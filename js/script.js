const canvas = document.createElement("canvas");
canvas.id = "bg-canvas";
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");

function resize(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

// particles
let particles = [];

for(let i=0;i<30;i++){
  particles.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    size: 10 + Math.random()*15,
    speed: 0.3 + Math.random()*0.8,
    type: Math.random() > 0.5 ? "heart" : "line"
  });
}

// heart
function drawHeart(x,y,size){
  ctx.beginPath();
  ctx.moveTo(x,y);

  ctx.bezierCurveTo(x, y - size, x - size, y - size, x - size, y);
  ctx.bezierCurveTo(x - size, y + size, x, y + size*1.5, x, y + size*2);
  ctx.bezierCurveTo(x, y + size*1.5, x + size, y + size, x + size, y);
  ctx.bezierCurveTo(x + size, y - size, x, y - size, x, y);

  ctx.strokeStyle = "rgba(255,255,255,0.25)";  // 🔥 STRONGER
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

// line
function drawLine(x,y,size){
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+size, y-size, x+size*2, y);

  ctx.strokeStyle = "rgba(255,255,255,0.18)"; // 🔥 STRONGER
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

// animation
function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

  particles.forEach(p=>{
    if(p.type==="heart"){
      drawHeart(p.x,p.y,p.size);
    }else{
      drawLine(p.x,p.y,p.size);
    }

    p.y -= p.speed;

    if(p.y < -50){
      p.y = canvas.height + 50;
      p.x = Math.random()*canvas.width;
    }
  });

  requestAnimationFrame(animate);
}

animate();