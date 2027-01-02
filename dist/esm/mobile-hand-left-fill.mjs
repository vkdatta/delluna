export const name="mobile-hand-left-fill";
export const id="dl_adc5788d4e99685675dd";
export const url=new URL("../icons/mobile/phone/mobile-hand-left/mobile-hand-left-fill.svg?v=39a23327840cf862acf02a3ee8d2c602615132070fc8c518c26f3b5c69565578",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
