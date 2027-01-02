export const name="yoshoku";
export const id="dl_443e67ac9a90a48da771";
export const url=new URL("../icons/food-drink/food/yoshoku/yoshoku.svg?v=8178c904e4faa0529f54d6cbb0132cd7821ad5b6dbcf9742fb069ce55a951a9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
