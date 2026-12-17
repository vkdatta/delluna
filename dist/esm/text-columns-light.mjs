export const name="text-columns-light";
export const id="dl_c3287182c8c5ea2ccd28";
export const url=new URL("../icons/text-editing/headings-fonts/text-columns/text-columns-light.svg?v=2aedd4f0d5f03e0b38bff64e845e3fff55130a508fdfb7333da56fd0012be3d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
