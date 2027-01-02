export const name="touch-double-fill";
export const id="dl_3cb33ce5153d83d17f9f";
export const url=new URL("../icons/mobile/gestures-sensors/touch-double/touch-double-fill.svg?v=b496346d4bf134d41141d4ec16894fe80778e8b32e492dec5269f7d26dafd3d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
