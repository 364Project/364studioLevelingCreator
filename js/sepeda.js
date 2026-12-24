export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=3*s;ctx.lineCap="round";
const w=(cx)=>{ctx.beginPath();ctx.arc(cx,y,16*s,0,7);ctx.stroke();
for(let i=0;i<3;i++){const a=t*6+i*2.1;ctx.beginPath();ctx.moveTo(cx,y);
ctx.lineTo(cx+Math.cos(a)*16*s,y+Math.sin(a)*16*s);ctx.stroke()}};
w(x-26*s);w(x+28*s);
ctx.beginPath();ctx.moveTo(x-26*s,y);ctx.lineTo(x-4*s,y-24*s);ctx.lineTo(x+28*s,y);
ctx.lineTo(x+8*s,y-26*s);ctx.lineTo(x-4*s,y-24*s);ctx.stroke();
const px=x+2*s,py=y-4*s; // pedal muter, lutut nekuk
for(const ph of [0,Math.PI]){const a=t*6+ph,fx=px+Math.cos(a)*11*s,fy=py+Math.sin(a)*11*s;
const kx=(px+fx)/2+8*s,ky=Math.min(py,fy)-16*s;
ctx.beginPath();ctx.moveTo(px,py-30*s);ctx.lineTo(kx,ky);ctx.lineTo(fx,fy);ctx.stroke();}
ctx.beginPath();ctx.moveTo(px,py-30*s);ctx.lineTo(px+14*s,py-44*s);ctx.stroke();
ctx.beginPath();ctx.arc(px+18*s,py-50*s,7*s,0,7);ctx.stroke();
ctx.beginPath();ctx.moveTo(px+14*s,py-44*s);ctx.lineTo(x+24*s,y-30*s);ctx.stroke();}