export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=4*s;ctx.lineCap="round";
const bob=Math.abs(Math.sin(t*9))*6*s,hipY=y-42*s-bob,hipX=x;
for(const ph of [0,Math.PI]){const a=Math.sin(t*9+ph),lift=Math.max(0,Math.cos(t*9+ph))*18*s;
const fx=hipX+a*30*s,fy=y-lift,kx=(hipX+fx)/2+14*s,ky=(hipY+fy)/2-8*s;
ctx.beginPath();ctx.moveTo(hipX,hipY);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();
const hx=hipX-a*20*s,hy=hipY-18*s+6*s;
ctx.beginPath();ctx.moveTo(hipX+8*s,hipY-30*s);ctx.lineTo(hx,hy);ctx.stroke();}
ctx.beginPath();ctx.moveTo(hipX,hipY);ctx.lineTo(hipX+12*s,hipY-34*s);ctx.stroke();
ctx.beginPath();ctx.arc(hipX+18*s,hipY-44*s,8*s,0,7);ctx.stroke();}