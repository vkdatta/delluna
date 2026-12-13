export const name="bezier-curve-duotone";
export const id="dl_e670e5fbe52f4737b503";
export const url=new URL("../icons/shapes/geometry-vector/bezier-curve/bezier-curve-duotone.svg?v=d5f48577d2faa9bac8770190bc69cce4a15dede7c7d36f57658b53abbb9e93bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
