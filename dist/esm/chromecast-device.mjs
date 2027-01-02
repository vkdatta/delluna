export const name="chromecast-device";
export const id="dl_d5c69168b38aa1991255";
export const url=new URL("../icons/mobile/connectivity/chromecast-device/chromecast-device.svg?v=cbd6f51081b9d2e2a1694edfbbf97c8af24d6d84ec06a57b927798fed66a4934",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
