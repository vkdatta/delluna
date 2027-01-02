export const name="local-parking-fill";
export const id="dl_3da4c3c2152d36b2f21b";
export const url=new URL("../icons/transport/cars-road/local-parking/local-parking-fill.svg?v=3b2bbeb51cb0073a82f07179ba1427f5f4e12976d8747b19d241cd76936beff5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
