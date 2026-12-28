// A static height field. Repaint only when the layout changes.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
function paint() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const scale = Math.min(devicePixelRatio, 2);
  canvas.width = w * scale;
  canvas.height = h * scale;
  ctx.scale(scale, scale);
  const glow = ctx.createRadialGradient(.63*w,.49*h,0,.63*w,.49*h,.48*w);
  glow.addColorStop(0,'#39286d70');
  glow.addColorStop(1,'#17112200');
  ctx.fillStyle=glow;
  ctx.fillRect(0,0,w,h);
  const bell = (x,z) => Math.exp(-x*x-z*z);
  const steps = Math.ceil(w/4.2);
  for(let j=0;j<116;j++) {
    const z=j/115;
    const points=[];
    for(let i=0;i<=steps;i++){
      const x=i/steps;
      const peak = .46*bell((x-.65+.18*z)/.185,(z-.32)/.25)
        +.29*bell((x-.88)/.22,(z-.67)/.24)
        +.18*bell((x-.31)/.17,(z-.63)/.23);
      const y=.42+.54*z-peak+.065*Math.sin(x*10+z*6)+.035*Math.cos(x*18-z*7);
      points.push([x*w,y*h,peak]);
    }
    ctx.beginPath();
    for(const [x,y] of points)ctx.lineTo(x,y);
    ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.closePath();
    ctx.fillStyle='rgba(10,10,14,.16)';
    ctx.fill();
    const gradient=ctx.createLinearGradient(0,0,w,0);
    gradient.addColorStop(0,'#7862ff');
    gradient.addColorStop(.34,'#9066ff');
    gradient.addColorStop(.59,'#ead5ff');
    gradient.addColorStop(.76,'#9582ff');
    gradient.addColorStop(1,'#518cfa');
    ctx.fillStyle=gradient;
    ctx.globalAlpha=Math.min(1,(1-z)*4,z*14);
    ctx.beginPath();
    for(const [x,y,p] of points){
      const radius=(.72+p*1.85+.38*z)*Math.min(1,w/650+.14);
      ctx.moveTo(x+radius,y);
      ctx.arc(x,y,radius,0,2*Math.PI);
    }
    ctx.fill();
    ctx.globalAlpha=1;
  }
}
new ResizeObserver(paint).observe(canvas);
