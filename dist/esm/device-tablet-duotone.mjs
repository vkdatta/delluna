export const name="device-tablet-duotone";
export const id="dl_4497d4ede1394a0eb29f";
export const url=new URL("../icons/devices/tablets-wearables/device-tablet/device-tablet-duotone.svg?v=8780fc75a54a080b5305ad4d03fcb469e97151e241e78e1c54526f6f1aa4bb28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
