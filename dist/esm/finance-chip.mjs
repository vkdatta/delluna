export const name="finance-chip";
export const id="dl_2bf7254c65a387af637f";
export const url=new URL("../icons/devices/hardware-components/finance-chip/finance-chip.svg?v=f70d452d55a4976f11fed07feb4184fc4fc55f03783bf522854855f03fc455d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
