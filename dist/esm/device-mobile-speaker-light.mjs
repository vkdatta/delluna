export const name="device-mobile-speaker-light";
export const id="dl_41e1a0f3a7134243b228";
export const url=new URL("../icons/mobile/phone/device-mobile-speaker/device-mobile-speaker-light.svg?v=e32da667970312e3029e77a307058b1a2b9fe99267044275c4bd6977b7f5ee72",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
