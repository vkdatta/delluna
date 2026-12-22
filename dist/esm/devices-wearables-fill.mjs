export const name="devices-wearables-fill";
export const id="dl_4bd9edaaf5c206bd6bf9";
export const url=new URL("../icons/devices/computers/devices-wearables/devices-wearables-fill.svg?v=1f4535bc99c9625e7973b96c0fcc2fd8091ba8b1447c284165ca3d708a21cd74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
