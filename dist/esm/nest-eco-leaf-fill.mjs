export const name="nest-eco-leaf-fill";
export const id="dl_b6bca26b888c1b3eeb56";
export const url=new URL("../icons/smart-home/nest-devices/nest-eco-leaf/nest-eco-leaf-fill.svg?v=2354ac49c1bdfbf77acfaea3aeb5ef74815f34858b8eb98eba1e05d771521f98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
