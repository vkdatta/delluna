export const name="spatial-tracking-fill";
export const id="dl_f85af5f81478e34dbbde";
export const url=new URL("../icons/devices/tablets-wearables/spatial-tracking/spatial-tracking-fill.svg?v=38ebee425c1e235a0bfe2c537d1538665b2b4566a699aedf36be8bc7cb542fcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
