export const name="layers-arrow-down";
export const id="dl_2a2dfba9d3164e9081c0";
export const url=new URL("../icons/ui/layout-panels/layers-arrow-down/layers-arrow-down.svg?v=21f59b3b100c48c1fe4d86679f687b098437ffd8a86d8708a9f797daf1278636",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
