export const name="oven-gen-fill";
export const id="dl_9d677b53b52f29458db0";
export const url=new URL("../icons/smart-home/appliances-kitchen/oven-gen/oven-gen-fill.svg?v=92695b97a698daa2bd71ae2978ac360f8cca3a90d04dd793d38ca4bbbe24bc96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
