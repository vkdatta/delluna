export const name="device-band";
export const id="dl_c2ea76ed3bf77270c34e";
export const url=new URL("../icons/devices/tablets-wearables/device-band/device-band.svg?v=d06b7c9630bf69928d65dea78958a5b5fb5b72f76274e3a8be26f8902af6b2ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
