export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=4*s;ctx.lineCap="round";
const bob=Math.abs(Math.sin(t*5))*3*s,hipY=y-44*s-bob;
for(const ph of [0,Math.PI]){const a=Math.sin(t*5+ph);
const fx=x+a*20*s,fy=y-Math.max(0,Math.cos(t*5+ph))*6*s;
ctx.beginPath();ctx.moveTo(x,hipY);ctx.lineTo((x+fx)/2+6*s,(hipY+fy)/2);ctx.lineTo(fx,fy);ctx.stroke();
ctx.beginPath();ctx.moveTo(x+4*s,hipY-30*s);ctx.lineTo(x-a*16*s,hipY-8*s);ctx.stroke();}
ctx.beginPath();ctx.moveTo(x,hipY);ctx.lineTo(x+4*s,hipY-34*s);ctx.stroke();
ctx.beginPath();ctx.arc(x+6*s,hipY-45*s,8*s,0,7);ctx.stroke();}