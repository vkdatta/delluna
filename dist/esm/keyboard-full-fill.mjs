export const name="keyboard-full-fill";
export const id="dl_dd8558b4814178f79176";
export const url=new URL("../icons/devices/computers/keyboard-full/keyboard-full-fill.svg?v=b4a63c1fad99d9b0439860f2135fbc7f0e5bde610ea941b273a003e5f60062a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
