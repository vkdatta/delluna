export const name="mobile-sensor-lo-fill";
export const id="dl_684c9771c9a4fcb3ab42";
export const url=new URL("../icons/mobile/phone/mobile-sensor-lo/mobile-sensor-lo-fill.svg?v=ca1b658d50779e6e480f531a496cb6a5bd568ab22906199889588d7824a156ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
