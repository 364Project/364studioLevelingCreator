export function drawFocus(ctx,video,W,H,t,f){
 if(!f.blur&&!f.zoom)return false;
 if(t<f.start||t>f.end)return false;
 const z=1+f.zoom*.35;
 ctx.save();ctx.filter=`blur(${f.blur}px)`;
 ctx.drawImage(video,0,0,W,H);ctx.restore();
 ctx.save();ctx.beginPath();
 ctx.arc(f.x*W,f.y*H,f.radius*W,0,7);ctx.clip();
 const dw=W*z,dh=H*z;
 ctx.drawImage(video,f.x*W-dw*f.x,f.y*H-dh*f.y,dw,dh);ctx.restore();
 return true;
}