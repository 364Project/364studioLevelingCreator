export function exportVideo(canvas,video,onDone){
 const stream=canvas.captureStream(30);
 const rec=new MediaRecorder(stream,{mimeType:"video/webm",videoBitsPerSecond:14_000_000});
 const chunks=[];rec.ondataavailable=e=>chunks.push(e.data);
 rec.onstop=()=>onDone(new Blob(chunks,{type:"video/webm"}));
 video.currentTime=0;video.play();rec.start();
 video.onended=()=>rec.stop();
}
export async function shareFile(blob){
 const file=new File([blob],"editor364.webm",{type:blob.type});
 if(navigator.canShare&&navigator.canShare({files:[file]}))
  await navigator.share({files:[file],title:"Editor Video 364"});
 else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=file.name;a.click();}
}