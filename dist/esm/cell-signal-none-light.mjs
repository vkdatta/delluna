export const name="cell-signal-none-light";
export const id="dl_c4431cc0eb7c418a9813";
export const url=new URL("../icons/mobile/cellular-signal/cell-signal-none/cell-signal-none-light.svg?v=3941397371f9d927a2d1beaf3618e5cf638bff61fc5a985d324ae0a6fa694154",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
