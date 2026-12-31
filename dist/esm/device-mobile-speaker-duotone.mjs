export const name="device-mobile-speaker-duotone";
export const id="dl_d1b3cd5de12c4d9f82d9";
export const url=new URL("../icons/mobile/phone/device-mobile-speaker/device-mobile-speaker-duotone.svg?v=f161bdbf4ece0bc08249d3ad2c1ac5a07e201ea9522304b657f11f621dbc7362",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
