export const name="devices-duotone";
export const id="dl_441e378c639e44e8ad68";
export const url=new URL("../icons/devices/computers/devices/devices-duotone.svg?v=54007db0a0ed39a2f7966e40cb15a6e115b59edb6a4333d64bdc687b85e105ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
