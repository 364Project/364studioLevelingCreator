import {draw as sepeda} from "./sepeda.js";
import {draw as berlari} from "./berlari.js";
import {draw as berjalan} from "./berjalan.js";
import {draw as matahari} from "./matahari.js";
import {draw as awan} from "./awan.js";
import {draw as kopi} from "./kopi.js";
import {draw as hujan} from "./hujan.js";
export const vectors={sepeda,berlari,berjalan,matahari,awan,kopi,hujan};
export function drawVectors(ctx,W,H,t,active){
 const pos={sepeda:[90,H-90],berlari:[90,H-80],berjalan:[90,H-80],
 matahari:[80,110],awan:[110,90],kopi:[W-70,H-100],hujan:[W/2,150]};
 for(const name of active){const [x,y]=pos[name]||[90,H-90];
  vectors[name](ctx,t,x,y,1,"#f3ead9");}}
