export const name="mobile-sound-2-fill";
export const id="dl_fa0086420af1bc7e2974";
export const url=new URL("../icons/mobile/phone/mobile-sound-2/mobile-sound-2-fill.svg?v=212c33a700aec95b798ad381ec7c02c1ea97eb2c6113aed4ef1c8f4239e83a0b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
