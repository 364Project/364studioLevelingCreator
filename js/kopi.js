export function draw(ctx,t,x,y,s,c){ctx.strokeStyle=c;ctx.lineWidth=3*s;
ctx.strokeRect(x-18*s,y-8*s,36*s,26*s);
ctx.beginPath();ctx.arc(x+24*s,y+5*s,9*s,-1.2,1.2);ctx.stroke();
for(const dx of[-8,4]){ctx.beginPath();
for(let i=0;i<=20;i++){const p=i/20;
ctx.lineTo(x+(dx+Math.sin(t*3+p*6)*4)*s,y-(14+p*26)*s);}ctx.stroke();}}