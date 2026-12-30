export const name="chevrons-down-fill";
export const id="dl_6819106e878d4ad6913d";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down/chevrons-down-fill.svg?v=f4ab4679b2dc96b3e8bb5f8fcd7dd857a9bfe8f07abb71c3d39174a93afa33d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
