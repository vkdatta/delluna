export const name="keyboard-off";
export const id="dl_023e218b04a84cd38f16";
export const url=new URL("../icons/devices/computers/keyboard-off/keyboard-off.svg?v=b45e942e8c93a4e5793898f196284aa6ed5aed619cf428620c899f9d2a2b72d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
