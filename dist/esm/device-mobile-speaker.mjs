export const name="device-mobile-speaker";
export const id="dl_7737f4c4110c4b149c9c";
export const url=new URL("../icons/mobile/phone/device-mobile-speaker/device-mobile-speaker.svg?v=0a167426bffbf28e6e151f35daf00ffe53ec040002d0cb328d8456178a4779dd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
