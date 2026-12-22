export const name="watch_alert-fill";
export const id="dl_fafb95feab1e9e2baf1a";
export const url=new URL("../icons/devices/tablets-wearables/watch_alert/watch_alert-fill.svg?v=5e1c56c8883a01d9fe5d2aff3ba29271b8463232881a17a33ce380800d65cc45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
