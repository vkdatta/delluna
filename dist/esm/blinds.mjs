export const name="blinds";
export const id="dl_a207ffc1b0be55f7d4a2";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds/blinds.svg?v=0cb87ddf62083cec0f851a4fe149f892058f69ef06321fcfc81fee206e5e54ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
