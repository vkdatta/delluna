export const name="towel-fill";
export const id="dl_9b480ad09e8a959a6e05";
export const url=new URL("../icons/smart-home/doors-windows-furniture/towel/towel-fill.svg?v=4402c1ebfcfffb16e2b506e9d9889f8884e639569cf6458550029c047a0cc78e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
