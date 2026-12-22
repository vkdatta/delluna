export const name="assistant-device-fill";
export const id="dl_7a2b0939d2e4094575e6";
export const url=new URL("../icons/development/ai-robots/assistant-device/assistant-device-fill.svg?v=156b25031ac1b9d60993b01661539a653c8cca922fec4ffd69a1899fc4762a12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
