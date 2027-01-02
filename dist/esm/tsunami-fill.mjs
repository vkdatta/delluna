export const name="tsunami-fill";
export const id="dl_ff7d5aa9c151efc368cf";
export const url=new URL("../icons/nature/hazards-disasters/tsunami/tsunami-fill.svg?v=1ad25e8428acdb670e4356fabe454600a90d4d77d9f3aabb93fb96befa2bd2a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
