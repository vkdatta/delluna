export const name="lightstrip-fill";
export const id="dl_5f2a691a82a9ae439cbb";
export const url=new URL("../icons/smart-home/lighting/lightstrip/lightstrip-fill.svg?v=0ee21892d22226837ad8c402408e1909d083043570a4175b6f0a5299bae63bad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
