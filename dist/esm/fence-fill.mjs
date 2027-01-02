export const name="fence-fill";
export const id="dl_d3b357bf1151b1910e58";
export const url=new URL("../icons/smart-home/doors-windows-furniture/fence/fence-fill.svg?v=3ea2997a286dd450f875a061b5cacf5905ef97a2ded14593c84d82fb896f9e19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
