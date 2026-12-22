export const name="scissors-duotone";
export const id="dl_d97c5af4e03ae10fba26";
export const url=new URL("../icons/tools-energy/hand-tools/scissors/scissors-duotone.svg?v=a1d6e1a9d9e9513d1791e83d09fe460fb48736d5f30aa5190fb26d6439114d77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
