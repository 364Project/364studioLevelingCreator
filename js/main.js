import {state} from "./state.js?v=4";
import {lutFilter} from "./lut.js?v=4";
import {drawOverlay} from "./overlay.js?v=4";
import {drawVectors} from "./index.js?v=4";
import {drawFocus} from "./focus.js?v=4";
import {recordVoice} from "./audio.js?v=4";
import {exportVideo,shareFile} from "./export.js?v=4";
import {buildUI} from "./ui.js?v=4";
const $=s=>document.querySelector(s);
const canvas=$("#preview"),ctx=canvas.getContext("2d"),video=$("#video");
const musicEl=$("#musicEl"),voiceEl=$("#voiceEl");
let lastBlob=null,recorder=null,clipNames=[];
const fmt=s=>isFinite(s)?Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0"):"0:00";
function loadClip(i,autoplay){
 state.index=i;video.src=state.clips[i];video.load();
 $("#clipinfo").textContent=`Klip ${i+1}/${state.clips.length}: ${clipNames[i]||""}`;
 video.onloadedmetadata=()=>{video.currentTime=Math.min(.05,video.duration/2);
  if(autoplay)video.play();};
}
$("#upload").onchange=e=>{
 const files=[...e.target.files];if(!files.length)return;
 state.clips=files.map(f=>URL.createObjectURL(f));
 clipNames=files.map(f=>f.name);loadClip(0,false);};
video.onended=()=>{ // lanjut klip berikutnya
 if(state.index<state.clips.length-1)loadClip(state.index+1,true);
 else{$("#play").textContent="▶";musicEl.pause();voiceEl.pause();}};
function syncAudio(play){
 for(const a of [musicEl,voiceEl]){if(!a.src)continue;
  if(play){a.currentTime=video.currentTime;a.play().catch(()=>{})}else a.pause();}}
$("#play").onclick=()=>{
 if(!state.clips.length)return;
 if(video.paused){if(video.ended||video.currentTime>=video.duration-.1)loadClip(0,true);
  else video.play();syncAudio(true);$("#play").textContent="⏸";}
 else{video.pause();syncAudio(false);$("#play").textContent="▶";}};
$("#seek").oninput=e=>{if(video.duration)
 video.currentTime=e.target.value/1000*video.duration;};
canvas.onclick=e=>{const r=canvas.getBoundingClientRect();
 state.focus.x=(e.clientX-r.left)/r.width;
 state.focus.y=(e.clientY-r.top)/r.height;};
$("#export").onclick=async()=>{
 if(!state.clips.length)return alert("Pilih video dulu bro");
 $("#export").textContent="⏳ Exporting...";
 await exportVideo(canvas,video,[video,musicEl,voiceEl],
  b=>{lastBlob=b;$("#export").textContent="⬇ Export";shareFile(b);},
  (t,d)=>{$("#export").textContent=`⏳ ${fmt(t)} / ${fmt(d)}`;});};
$("#share").onclick=()=>lastBlob?shareFile(lastBlob):alert("Export dulu bro");
buildUI($("#panel"),{
 record:async btn=>{
  if(recorder){state.voiceUrl=await recorder.stop();recorder=null;
   voiceEl.src=state.voiceUrl;btn.textContent="🎙 Rekam ulang suara + subtitle";
   btn.classList.remove("on");return;}
  btn.textContent="⏹ Stop rekam";btn.classList.add("on");
  recorder=await recordVoice(txt=>{
   state.subtitles=[{text:txt,start:0,end:999}];});},
 music:f=>{if(f){state.musicUrl=URL.createObjectURL(f);musicEl.src=state.musicUrl;}},
 volumes:()=>{musicEl.volume=state.vol.music;video.volume=state.vol.clip;}});
function drawCover(c,x,y,w,h){ // crop tengah, nggak gepeng
 const vw=video.videoWidth,vh=video.videoHeight;if(!vw)return;
 const s=Math.max(w/vw,h/vh),dw=vw*s,dh=vh*s;
 c.drawImage(video,x+(w-dw)/2,y+(h-dh)/2,dw,dh);}
function frame(){
 const W=canvas.width,H=canvas.height,t=video.currentTime||0;
 canvas.duration=video.duration||0;
 ctx.fillStyle="#000";ctx.fillRect(0,0,W,H);
 if(video.readyState>=2){
  drawCover(ctx,0,0,W,H); // asli
  if(state.lutIntensity>0){ // LUT ditumpuk sesuai intensity
   ctx.save();ctx.globalAlpha=state.lutIntensity;
   ctx.filter=lutFilter(state.lut,1);
   if(!drawFocus(ctx,drawCover,W,H,t,state.focus))drawCover(ctx,0,0,W,H);
   ctx.restore();}
  // transisi fade di akhir klip kalau ada klip berikutnya
  if(state.transition!=="cut"&&state.index<state.clips.length-1&&video.duration){
   const sisa=video.duration-t;
   if(sisa<.6){ctx.fillStyle=`rgba(0,0,0,${state.transition==="fade"?1-sisa/.6:(.6-sisa)/.6})`;
    ctx.fillRect(0,0,W,H);}}}
 drawVectors(ctx,W,H,performance.now()/1000,state.vectors);
 drawOverlay(ctx,W,H,t,state);
 if(video.duration){$("#seek").value=t/video.duration*1000;
  $("#time").textContent=fmt(t)+" / "+fmt(video.duration);}
 requestAnimationFrame(frame);}
frame();
