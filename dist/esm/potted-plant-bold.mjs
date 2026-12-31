export const name="potted-plant-bold";
export const id="dl_4598c0322d524b74a4a4";
export const url=new URL("../icons/nature/plants-trees/potted-plant/potted-plant-bold.svg?v=42e72cf8b2d0e0c249fe1da0155bc54330f0de11365bbb8dbb9cbc312559f9e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
