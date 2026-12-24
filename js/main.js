import {state} from "./state.js?v=3";
import {lutFilter} from "./lut.js?v=3";
import {drawOverlay} from "./overlay.js?v=3";
import {drawVectors} from "./index.js?v=3";
import {drawFocus} from "./focus.js?v=3";
import {recordVoice} from "./audio.js?v=3";
import {exportVideo,shareFile} from "./export.js?v=3";
import {buildUI} from "./ui.js?v=3";
const canvas=document.querySelector("#preview"),ctx=canvas.getContext("2d");
const video=document.querySelector("#video");
let lastBlob=null,recorder=null;
document.querySelector("#upload").onchange=e=>{
 state.clips=[...e.target.files].map(f=>URL.createObjectURL(f));
 if(state.clips[0]){video.src=state.clips[0];video.load();}};
canvas.onclick=e=>{const r=canvas.getBoundingClientRect();
 state.focus.x=(e.clientX-r.left)/r.width;state.focus.y=(e.clientY-r.top)/r.height;};
document.querySelector("#play").onclick=()=>video.paused?video.play():video.pause();
document.querySelector("#export").onclick=()=>exportVideo(canvas,video,b=>{lastBlob=b;shareFile(b)});
document.querySelector("#share").onclick=()=>lastBlob&&shareFile(lastBlob);
buildUI(document.querySelector("#panel"),{
 record:async()=>{ if(recorder){state.voiceUrl=await recorder.stop();recorder=null;return;}
  recorder=await recordVoice(txt=>{state.subtitles=[{text:txt,start:0,end:999}]});},
 music:f=>{if(f)state.musicUrl=URL.createObjectURL(f)}});
function frame(){
 const W=canvas.width,H=canvas.height,t=video.currentTime||0;
 canvas.duration=video.duration||0;
 ctx.fillStyle="#000";ctx.fillRect(0,0,W,H);
 if(video.readyState>=2){
  ctx.save();ctx.filter=lutFilter(state.lut,state.lutIntensity);
  if(!drawFocus(ctx,video,W,H,t,state.focus))ctx.drawImage(video,0,0,W,H);
  ctx.restore();}
 drawVectors(ctx,W,H,performance.now()/1000,state.vectors);
 drawOverlay(ctx,W,H,t,state);
 requestAnimationFrame(frame);}
frame();
