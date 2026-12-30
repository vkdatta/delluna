export const name="chevrons-left-right-fill";
export const id="dl_b19a08b3017f42949c36";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right/chevrons-left-right-fill.svg?v=b7868c2302155bab66889a2de9f321d0a3611dce9d5cdee3de647ecd2aed40df",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
