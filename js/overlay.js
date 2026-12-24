export function drawOverlay(ctx,W,H,t,s){
 ctx.fillStyle="#f3ead9";ctx.textAlign="left";
 if(t<2.5){const a=Math.min(1,t/.5,(2.5-t)/.5);ctx.globalAlpha=Math.max(0,a);
  ctx.font="700 44px 'Inter Tight',sans-serif";ctx.fillText(s.title,36,H-150);
  ctx.font="500 19px Inter,sans-serif";ctx.fillText(s.label,38,H-185);ctx.globalAlpha=1;}
 const d=ctx.canvas.duration||0;
 if(d&&t>d-2){ctx.globalAlpha=Math.min(1,(d-t)/.5);ctx.font="700 34px 'Inter Tight'";
  ctx.fillText(s.closing,36,H-120);ctx.globalAlpha=1;}
 for(const x of s.texts){if(t>=x.start&&t<=x.end){ctx.font=`700 ${x.size||36}px 'Inter Tight'`;
  ctx.fillText(x.text,x.x*W,x.y*H);}}
 const sub=s.subtitles.find(x=>t>=x.start&&t<=x.end);
 if(sub){ctx.textAlign="center";ctx.font="700 30px Inter";
  ctx.strokeStyle="rgba(0,0,0,.8)";ctx.lineWidth=6;ctx.strokeText(sub.text,W/2,H-70);
  ctx.fillText(sub.text,W/2,H-70);}
}