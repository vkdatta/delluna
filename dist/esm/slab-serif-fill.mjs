export const name="slab-serif-fill";
export const id="dl_c48422357861818a8faa";
export const url=new URL("../icons/text-editing/headings-fonts/slab-serif/slab-serif-fill.svg?v=eb810fc870eb90ff4a48ac6b75a92739a7dfe83f564a15ee8c6a6e1e683eb42a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
