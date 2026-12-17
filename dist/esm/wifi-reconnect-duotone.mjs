export const name="wifi-reconnect-duotone";
export const id="dl_5b5839ea27bf40b3a36c";
export const url=new URL("../icons/wifi-icons/wifi-reconnect/wifi-reconnect-duotone.svg?v=53207f2531e9b1f5263915354a7c29d8a58cdb6e52d630f7c58dbec7fe15eb80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
