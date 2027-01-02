export const name="uppercase-fill";
export const id="dl_1fa11b126a05e3a69e23";
export const url=new URL("../icons/text-editing/headings-fonts/uppercase/uppercase-fill.svg?v=e8d86591eb2e4f20899f3a8c1dc1736b56127196b9b39b28e057d3688a7c2471",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
