export const name="desktop-duotone";
export const id="dl_3aef17c0731146efb3d1";
export const url=new URL("../icons/devices/computers/desktop/desktop-duotone.svg?v=bf8a8a436772763ff5e430428c3c2850c601057fef1009dee7a24a02ed709c3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
