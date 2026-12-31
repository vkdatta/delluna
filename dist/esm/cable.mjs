export const name="cable";
export const id="dl_328a82303a714ac0892c";
export const url=new URL("../icons/devices/peripherals/cable/cable.svg?v=ed96fb3b0838bdf287d4637bec497bc074fd3d1aeab0a6df4c1c5b698b3b56cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
