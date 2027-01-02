export const name="glass-cup-fill";
export const id="dl_77eb64d08c5bb8efe003";
export const url=new URL("../icons/food-drink/drinks/glass-cup/glass-cup-fill.svg?v=ce74a48aaa14504663a81adbafd41705844d43d1a395cc214733d8793edff275",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
