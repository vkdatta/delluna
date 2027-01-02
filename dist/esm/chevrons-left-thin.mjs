export const name="chevrons-left-thin";
export const id="dl_7e3a5658b0ce483d8e15";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left/chevrons-left-thin.svg?v=ac0834829814d0c99abbdaa301c631479c22a0e66c98a17438d50f9767a2fe07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
