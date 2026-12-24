export async function recordVoice(onText){
 const stream=await navigator.mediaDevices.getUserMedia({audio:true});
 const rec=new MediaRecorder(stream),chunks=[];
 rec.ondataavailable=e=>chunks.push(e.data);
 const done=new Promise(r=>rec.onstop=()=>r(URL.createObjectURL(new Blob(chunks))));
 // subtitle dari suara (Chrome Android)
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 let sr=null;
 if(SR&&onText){sr=new SR();sr.lang="id-ID";sr.continuous=true;sr.interimResults=true;
  sr.onresult=e=>{let txt="";for(const r of e.results)txt+=r[0].transcript;onText(txt)};sr.start();}
 rec.start();
 return {stop:async()=>{rec.stop();sr&&sr.stop();stream.getTracks().forEach(t=>t.stop());return done}};
}