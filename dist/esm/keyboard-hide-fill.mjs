export const name="keyboard-hide-fill";
export const id="dl_9c9ed3cb56dd52b5119f";
export const url=new URL("../icons/devices/computers/keyboard-hide/keyboard-hide-fill.svg?v=ea3d334bb7d5aa51e67d71f6d39d2aab2a5de0cd941676e20b5a23362d6ffee8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
