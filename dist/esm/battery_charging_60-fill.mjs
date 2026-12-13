export const name="battery_charging_60-fill";
export const id="dl_0969541e6e6f30f30389";
export const url=new URL("../icons/mobile/battery/battery_charging_60/battery_charging_60-fill.svg?v=c4fa8cd1b30b0bae0a9457cb75741a6e164e6e62151a9fe4719c64b64fcd5c98",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
