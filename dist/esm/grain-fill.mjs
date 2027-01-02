export const name="grain-fill";
export const id="dl_4605e5eb452c0b3f6793";
export const url=new URL("../icons/shapes/lines-dots-patterns/grain/grain-fill.svg?v=8804d859d66edeaa1180af71e0153687726851482de02d7c5e0ca4c410eeca94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
