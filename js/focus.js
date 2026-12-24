export function drawFocus(ctx,draw,W,H,t,f){
 if((!f.blur&&!f.zoom)||t<f.start||t>f.end)return false;
 ctx.save();ctx.filter=`blur(${f.blur}px)`;draw(ctx,0,0,W,H);ctx.restore();
 ctx.save();ctx.beginPath();ctx.arc(f.x*W,f.y*H,f.radius*W,0,7);ctx.clip();
 const z=1+f.zoom*.4,dw=W*z,dh=H*z;
 draw(ctx,f.x*W-dw*f.x,f.y*H-dh*f.y,dw,dh);ctx.restore();
 return true;
}