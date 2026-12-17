export const name="flashlight-off";
export const id="dl_780c3a89999f4161b138";
export const url=new URL("../icons/smart-home/lighting/flashlight-off/flashlight-off.svg?v=ad108345405d7e9e8bc87141c020adf0b34c8aa5e40602e94bb466b258112c97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
