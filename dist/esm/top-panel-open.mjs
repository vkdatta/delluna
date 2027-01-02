export const name="top-panel-open";
export const id="dl_4a7562519bd25719dd94";
export const url=new URL("../icons/ui/layout-panels/top-panel-open/top-panel-open.svg?v=4a37f21160544d66dd8cb9c106d16bca9b2d9bcb9a200f597edb7003d3a02357",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
