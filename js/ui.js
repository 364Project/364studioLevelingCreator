import {state} from "./state.js?v=3";
import {lutNames} from "./lut.js?v=3";
import {transitions} from "./transitions.js?v=3";
import {vectors} from "./index.js?v=3";
export function buildUI(el,handlers){
 el.innerHTML=`
 <label>LUT <select id="lut">${lutNames.map(n=>`<option>${n}</option>`).join("")}</select></label>
 <label>Intensity <input id="lutI" type="range" min="0" max="1" step=".01" value=".75"></label>
 <label>Transisi <select id="trans">${transitions.map(n=>`<option>${n}</option>`).join("")}</select></label>
 <label>Judul opening <input id="title" value="${state.title}"></label>
 <label>Label <input id="label" value="${state.label}"></label>
 <label>Teks closing <input id="closing" value="${state.closing}"></label>
 <label>Tambah teks <input id="newText" placeholder="teks bebas"></label>
 <button id="addText">+ Teks</button>
 <div>${Object.keys(vectors).map(n=>`<label><input type="checkbox" class="vec" value="${n}" ${state.vectors.has(n)?"checked":""}> ${n}</label>`).join("")}</div>
 <label>Blur fokus <input id="fBlur" type="range" min="0" max="18" value="0"></label>
 <label>Zoom fokus <input id="fZoom" type="range" min="0" max="1" step=".01" value="0"></label>
 <button id="rec">🎙 Rekam suara + subtitle</button>
 <label>Musik background <input id="music" type="file" accept="audio/*"></label>
 <label>Volume musik <input id="volMusic" type="range" min="0" max="1" step=".01" value=".35"></label>`;
 const q=s=>el.querySelector(s);
 q("#lut").onchange=e=>state.lut=e.target.value;
 q("#lutI").oninput=e=>state.lutIntensity=+e.target.value;
 q("#trans").onchange=e=>state.transition=e.target.value;
 q("#title").oninput=e=>state.title=e.target.value;
 q("#label").oninput=e=>state.label=e.target.value;
 q("#closing").oninput=e=>state.closing=e.target.value;
 q("#addText").onclick=()=>state.texts.push({text:q("#newText").value,start:0,end:999,x:.08,y:.6,size:36});
 el.querySelectorAll(".vec").forEach(c=>c.onchange=()=>c.checked?state.vectors.add(c.value):state.vectors.delete(c.value));
 q("#fBlur").oninput=e=>state.focus.blur=+e.target.value;
 q("#fZoom").oninput=e=>state.focus.zoom=+e.target.value;
 q("#rec").onclick=handlers.record;
 q("#music").onchange=e=>handlers.music(e.target.files[0]);
 q("#volMusic").oninput=e=>state.vol.music=+e.target.value;
}
