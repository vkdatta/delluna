export const name="keyboard-external-input-fill";
export const id="dl_70e75580d15a327bb38e";
export const url=new URL("../icons/devices/computers/keyboard-external-input/keyboard-external-input-fill.svg?v=234a34dce4f4f0cb0ea254f7412d05c4aa2c57263be8e938568738cd9cee702f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
