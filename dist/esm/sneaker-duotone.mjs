export const name="sneaker-duotone";
export const id="dl_f6bc6487c1b9b4b0fc9d";
export const url=new URL("../icons/leisure/fashion/sneaker/sneaker-duotone.svg?v=2b4d90f29c3708d4af83fc78c89802fded0a2d53ccf1b2c68f22fb38c17f0a41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
