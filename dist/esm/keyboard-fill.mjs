export const name="keyboard-fill";
export const id="dl_d1bb3cd8441d4b609be5";
export const url=new URL("../icons/devices/computers/keyboard/keyboard-fill.svg?v=43d265edc6585ecc2a8a28edd15abe550ad5aa9ffe916c439e8cd76d6ea7df54",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
