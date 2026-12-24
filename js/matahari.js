export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=3*s;
const p=Math.min(1,(t%6)/3),cy=y+20*s-p*34*s;
ctx.beginPath();ctx.arc(x,cy,16*s,Math.PI,0);ctx.stroke();
for(let i=0;i<5;i++){const a=Math.PI+i*Math.PI/4;
ctx.beginPath();ctx.moveTo(x+Math.cos(a)*22*s,cy+Math.sin(a)*22*s);
ctx.lineTo(x+Math.cos(a)*(30+p*8)*s,cy+Math.sin(a)*(30+p*8)*s);ctx.stroke();}
ctx.beginPath();ctx.moveTo(x-42*s,y+20*s);ctx.lineTo(x+42*s,y+20*s);ctx.stroke();}