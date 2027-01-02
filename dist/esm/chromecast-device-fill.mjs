export const name="chromecast-device-fill";
export const id="dl_fdea92b52b3e3918ccc9";
export const url=new URL("../icons/mobile/connectivity/chromecast-device/chromecast-device-fill.svg?v=d0f505f6d5e895cd441e64e9c51727e0f8259343045a86ee5c9f6e173a2fd29f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
