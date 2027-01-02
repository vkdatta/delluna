export const name="dock-to-left";
export const id="dl_71eff19b58a6d5d61bbb";
export const url=new URL("../icons/devices/peripherals/dock-to-left/dock-to-left.svg?v=534d840e24699740e80aa3c954d8719054e0635a228f37f4f44d0869dfbd8ca5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
