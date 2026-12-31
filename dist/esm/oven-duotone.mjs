export const name="oven-duotone";
export const id="dl_b33fa6529eda425585a1";
export const url=new URL("../icons/smart-home/appliances-kitchen/oven/oven-duotone.svg?v=ea07da9006fa113e2125645ed6e69e3071de514fc57dc38df59676c134e5dbf2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
