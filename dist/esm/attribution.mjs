export const name="attribution";
export const id="dl_904ee6cde17dfd887169";
export const url=new URL("../icons/finance-commerce/advertising/attribution/attribution.svg?v=0c805833910d76db117ec9dba410b7abc7f55743603a458076d3a2be5485ca9c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
