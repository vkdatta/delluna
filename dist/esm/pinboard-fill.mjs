export const name="pinboard-fill";
export const id="dl_b7db570e803c5fa4ff93";
export const url=new URL("../icons/ui/layout-panels/pinboard/pinboard-fill.svg?v=315d9fdc1926cee2822c3caa06292d5c3cf57fd3972952c2a3f73b23f7528432",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
