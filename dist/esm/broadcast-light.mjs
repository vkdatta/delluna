export const name="broadcast-light";
export const id="dl_c80aa08f9b83491fbf68";
export const url=new URL("../icons/mobile/connectivity/broadcast/broadcast-light.svg?v=c280ca0eded1b861471a2d40c6490d75199aec8435c28d6fbf57c44fe3f1ac1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
