export const name="network_cell-fill";
export const id="dl_e7a2c9e49b193b9a0c53";
export const url=new URL("../icons/mobile/cellular-signal/network_cell/network_cell-fill.svg?v=df17772bc43d88113991d196f1d7bbfa4db1009fc579c661ede5d50a2e05f996",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
