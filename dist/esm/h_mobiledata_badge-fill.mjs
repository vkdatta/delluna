export const name="h_mobiledata_badge-fill";
export const id="dl_8aff9876c897dcde672e";
export const url=new URL("../icons/mobile/cellular-signal/h_mobiledata_badge/h_mobiledata_badge-fill.svg?v=858b4d87b262f95e73cbc59531ee33a4d2634d61fa9e61e37a5ebc6595d55e6b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
