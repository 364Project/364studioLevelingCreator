const LUTS={street:"contrast(1.12) saturate(.82) sepia(.18) brightness(.96)",
coffee:"contrast(1.05) saturate(.9) sepia(.38) brightness(1.02)",
rust:"contrast(1.15) saturate(.95) sepia(.45) hue-rotate(-8deg)",
clean:"contrast(1.03) saturate(1.02) brightness(1.03)"};
export function lutFilter(name,i){return i<=0?"none":LUTS[name]||"none"}
export const lutNames=Object.keys(LUTS);
