export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=3*s;
const ox=((t*14)%160)-80;ctx.beginPath();
ctx.arc(x+ox,y,16*s,Math.PI*.5,Math.PI*1.5);ctx.arc(x+ox+18*s,y-10*s,20*s,Math.PI,0);
ctx.arc(x+ox+40*s,y,15*s,Math.PI*1.5,Math.PI*.5);ctx.closePath();ctx.stroke();}