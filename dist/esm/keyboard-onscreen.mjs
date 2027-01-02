export const name="keyboard-onscreen";
export const id="dl_84377670bacd96cad4e8";
export const url=new URL("../icons/devices/computers/keyboard-onscreen/keyboard-onscreen.svg?v=f0b9ddba682020ecbbf42db7c6cfd2d1564c5090c9726bbfebe6c519473d6d01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
