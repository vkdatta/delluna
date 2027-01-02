export const name="sensors-fill";
export const id="dl_455f54ca109cd1e3330c";
export const url=new URL("../icons/smart-home/sensors-detectors/sensors/sensors-fill.svg?v=84f1be3ccb77ec3a33772cedfa66b659d30b49657fadfc1bb859a4228b3fdc4e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
