export const name="layout-freeform";
export const id="dl_11374d3d59534e1ea77a";
export const url=new URL("../icons/ui/layout-panels/layout-freeform/layout-freeform.svg?v=8ee948e8fb1a9c475557557d7e82b1cf3476e09b52c3a8a7101c666df0e36722",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
