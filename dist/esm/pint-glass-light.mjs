export const name="pint-glass-light";
export const id="dl_da16fa19fe3348bbb835";
export const url=new URL("../icons/food-drink/drinks/pint-glass/pint-glass-light.svg?v=0937c1c167fdf0a0ffc0d729fbdffd8593b0ae60a2d78228b88c5a6f8c33cb13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
