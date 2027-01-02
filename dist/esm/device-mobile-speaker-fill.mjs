export const name="device-mobile-speaker-fill";
export const id="dl_df2a88711a8542c4aebb";
export const url=new URL("../icons/mobile/phone/device-mobile-speaker/device-mobile-speaker-fill.svg?v=b80bf81062273cc5f2914131abd4c179ac8970dec5540c6fcb8ca2eaa306625f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
