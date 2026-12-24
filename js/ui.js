import {state} from "./state.js?v=4";
import {lutNames} from "./lut.js?v=4";
import {transitions} from "./transitions.js?v=4";
import {vectors} from "./index.js?v=4";
export function buildUI(el,h){
 el.innerHTML=`
 <details open><summary>🎨 LUT & Transisi</summary>
 <label>LUT <select id="lut">${lutNames.map(n=>`<option>${n}</option>`).join("")}</select></label>
 <label>Intensity <input id="lutI" type="range" min="0" max="1" step=".01" value=".75"></label>
 <label>Transisi antar klip <select id="trans">${transitions.map(n=>`<option>${n}</option>`).join("")}</select></label></details>
 <details open><summary>✍️ Teks & Overlay</summary>
 <label>Judul opening <input id="title" value="${state.title}"></label>
 <label>Label <input id="label" value="${state.label}"></label>
 <label>Teks closing <input id="closing" value="${state.closing}"></label>
 <label>Tambah teks bebas <input id="newText" placeholder="tulis teksnya"></label>
 <button id="addText">+ Tambah teks</button><div id="txtlist"></div></details>
 <details open><summary>🚲 Vector bergerak</summary>
 <div class="chips">${Object.keys(vectors).map(n=>`<button class="chip vec ${state.vectors.has(n)?"on":""}" data-v="${n}">${n}</button>`).join("")}</div></details>
 <details><summary>🎯 Fokus subjek</summary>
 <p style="font-size:13px;opacity:.8">Tap titik subjek di preview, lalu naikkan blur/zoom.</p>
 <label>Blur sekeliling <input id="fBlur" type="range" min="0" max="18" value="0"></label>
 <label>Zoom subjek <input id="fZoom" type="range" min="0" max="1" step=".01" value="0"></label></details>
 <details><summary>🎙 Suara & Musik</summary>
 <button id="rec">🎙 Mulai rekam suara + subtitle</button>
 <label>Musik background <input id="music" type="file" accept="audio/*"></label>
 <label>Volume musik <input id="volMusic" type="range" min="0" max="1" step=".01" value=".35"></label>
 <label>Volume video <input id="volClip" type="range" min="0" max="1" step=".01" value="1"></label></details>`;
 const q=s=>el.querySelector(s);
 q("#lut").onchange=e=>state.lut=e.target.value;
 q("#lutI").oninput=e=>state.lutIntensity=+e.target.value;
 q("#trans").onchange=e=>state.transition=e.target.value;
 q("#title").oninput=e=>state.title=e.target.value;
 q("#label").oninput=e=>state.label=e.target.value;
 q("#closing").oninput=e=>state.closing=e.target.value;
 const renderTexts=()=>{q("#txtlist").innerHTML=state.texts.map((t,i)=>
  `<div class="txtitem"><span>${t.text}</span><button data-del="${i}">✕</button></div>`).join("");
  q("#txtlist").querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
   state.texts.splice(+b.dataset.del,1);renderTexts();});};
 q("#addText").onclick=()=>{const v=q("#newText").value.trim();if(!v)return;
  state.texts.push({text:v,start:0,end:999,x:.08,y:.55,size:36});
  q("#newText").value="";renderTexts();};
 el.querySelectorAll(".vec").forEach(c=>c.onclick=()=>{
  const n=c.dataset.v;
  state.vectors.has(n)?state.vectors.delete(n):state.vectors.add(n);
  c.classList.toggle("on");});
 q("#fBlur").oninput=e=>state.focus.blur=+e.target.value;
 q("#fZoom").oninput=e=>state.focus.zoom=+e.target.value;
 q("#rec").onclick=()=>h.record(q("#rec"));
 q("#music").onchange=e=>h.music(e.target.files[0]);
 q("#volMusic").oninput=e=>{state.vol.music=+e.target.value;h.volumes();};
 q("#volClip").oninput=e=>{state.vol.clip=+e.target.value;h.volumes();};
}