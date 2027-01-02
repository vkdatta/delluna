export const name="move-left";
export const id="dl_1e5963756c6b9b228e7c";
export const url=new URL("../icons/mobile/gestures-sensors/move-left/move-left.svg?v=f6078adceb2c67f5382b2c6d9201b2d67a47f409526091a9378aa33b805dbea8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
