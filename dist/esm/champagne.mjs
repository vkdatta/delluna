export const name="champagne";
export const id="dl_b09c4607c6664780b5d1";
export const url=new URL("../icons/food-drink/drinks/champagne/champagne.svg?v=0fceb1275e78cbfb8c2ef42912b466225ad487349d0e240cccfda32247245bcd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
