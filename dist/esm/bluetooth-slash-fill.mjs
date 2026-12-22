export const name="bluetooth-slash-fill";
export const id="dl_0419b33f30f7442e8615";
export const url=new URL("../icons/mobile/connectivity/bluetooth-slash/bluetooth-slash-fill.svg?v=809be51ee1f74bf4dc810f88637e62bf3846160dc9a835b22b2a55b154cb96e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
