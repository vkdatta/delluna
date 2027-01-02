export const name="parking-sign-fill";
export const id="dl_dfe2c69416c82557d748";
export const url=new URL("../icons/transport/cars-road/parking-sign/parking-sign-fill.svg?v=78d3c836d0244fd76cf76acdf9cca1df03b80b264a4cd077c624cd723d8c7b2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
