export const name="mobile-hand-fill";
export const id="dl_55db1658d586e0c24f27";
export const url=new URL("../icons/mobile/phone/mobile-hand/mobile-hand-fill.svg?v=ab3584115e684e0bd6a378632266abd7641ac1732b6e803556721c635368ca1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
