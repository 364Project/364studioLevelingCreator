export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=2*s;
for(let i=0;i<26;i++){const rx=x-70*s+(i*37%140)*s;
const ry=y-60*s+((t*160+i*53)%130)*s;
ctx.beginPath();ctx.moveTo(rx,ry);ctx.lineTo(rx-5*s,ry+14*s);ctx.stroke();}}