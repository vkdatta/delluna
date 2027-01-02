export const name="fastfood-fill";
export const id="dl_12b5b182b1c98fed34fc";
export const url=new URL("../icons/food-drink/food/fastfood/fastfood-fill.svg?v=58bae8274566e07e47111211c172f589c3d365cda847fe24673d861c6d91f147",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
