export const name="bluetooth-slash-duotone";
export const id="dl_63f68b7b3e26459384a6";
export const url=new URL("../icons/mobile/connectivity/bluetooth-slash/bluetooth-slash-duotone.svg?v=d25a9261feb83c881dc30eb6186040a64c9c4912484c2c753429125712609917",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
