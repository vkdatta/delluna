export const name="wand-shine-fill";
export const id="dl_d815c47955566f2bf6ba";
export const url=new URL("../icons/leisure/entertainment-celebration/wand-shine/wand-shine-fill.svg?v=bec473f7e219c3da4e7eb48e2e62d58a1998568b031ab6c495db1e232830193e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
