export const name="device-hub";
export const id="dl_b79e3f0e85641ad2d092";
export const url=new URL("../icons/mobile/connectivity/device-hub/device-hub.svg?v=686683b1467ba0a1d2887c28d92f0e4f885e9c3aa91f3a561eec97676d127ffd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
