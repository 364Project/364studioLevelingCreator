export async function exportVideo(canvas,video,audios,onDone,onProgress){
 const stream=canvas.captureStream(30);
 try{
  const ac=new AudioContext(),dest=ac.createMediaStreamDestination();
  for(const a of audios){if(!a.src)continue;
   const src=ac.createMediaElementSource(a),g=ac.createGain();
   g.gain.value=a.volume;src.connect(g);g.connect(dest);g.connect(ac.destination);}
  dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
 }catch(e){console.warn("audio export",e)}
 const mime=MediaRecorder.isTypeSupported("video/mp4")?"video/mp4":"video/webm";
 const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:14_000_000});
 const chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
 rec.onstop=()=>onDone(new Blob(chunks,{type:mime}));
 video.currentTime=0;
 audios.forEach(a=>{if(a.src){a.currentTime=0;a.play().catch(()=>{})}});
 await video.play();rec.start(250);
 const iv=setInterval(()=>onProgress&&onProgress(video.currentTime,video.duration),250);
 video.onended=()=>{clearInterval(iv);audios.forEach(a=>a.pause());rec.stop();};
}
export async function shareFile(blob){
 const ext=blob.type.includes("mp4")?"mp4":"webm";
 const file=new File([blob],"editor364."+ext,{type:blob.type});
 if(navigator.canShare&&navigator.canShare({files:[file]}))
  await navigator.share({files:[file],title:"Editor Video 364"});
 else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=file.name;a.click();}
}