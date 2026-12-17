export const name="beef-off";
export const id="dl_a2ddcda247f541dd8f04";
export const url=new URL("../icons/food-drink/food/beef-off/beef-off.svg?v=bfce2e36081ba2348e36c6a7ab195d24f91fdc645049d11003f5a0131e232a18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
