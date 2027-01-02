export const name="keyboard-alt-fill";
export const id="dl_8c7686c2f7600b320a04";
export const url=new URL("../icons/devices/computers/keyboard-alt/keyboard-alt-fill.svg?v=0dd79695a77787cc284fc6ab466fad5e8704d29cebc9fd3f99441ccc86041b3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
