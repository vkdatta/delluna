export const name="slab-serif";
export const id="dl_a7e28b742cb39e2d689b";
export const url=new URL("../icons/text-editing/headings-fonts/slab-serif/slab-serif.svg?v=49ae2385e2f34909910516ce4d5a677f696aacfe1a12681b19b4dd8c780b87ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
