export const transitions=["cut","fade","dissolve","zoom"];
export function transitionAlpha(type,p){ // p 0..1 di sambungan klip
 if(type==="fade") return Math.sin(p*Math.PI);
 if(type==="dissolve") return p;
 return 0;}
