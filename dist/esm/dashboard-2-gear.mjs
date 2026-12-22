export const name="dashboard-2-gear";
export const id="dl_57a701d7bde241f4dcf9";
export const url=new URL("../icons/ui/layout-panels/dashboard-2-gear/dashboard-2-gear.svg?v=4a19da0b01a9cc13c7810b43616efed6d51705a5eccd9dd38d7fd60e35ff500a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
