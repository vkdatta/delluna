export const name="can-soda";
export const id="dl_3d3baf4b012f4c678697";
export const url=new URL("../icons/food-drink/food/can-soda/can-soda.svg?v=55fd3b7bc98e988180cab2c123e5786d7c935e77d610692610424049c2c71c33",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
