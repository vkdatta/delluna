export const name="ice-cream-duotone";
export const id="dl_940ec24486af4a50b9f4";
export const url=new URL("../icons/food-drink/food/ice-cream/ice-cream-duotone.svg?v=f9cee8928ee15cc593cb068b4bf39c41e47c4fbf7f62a77a344c24f933dce98e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
