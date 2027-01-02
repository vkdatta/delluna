export const name="aspect-ratio-fill";
export const id="dl_f777f06e88b8bf812d6b";
export const url=new URL("../icons/ui/layout-panels/aspect-ratio/aspect-ratio-fill.svg?v=5be3c74a14476e6da3722b47d05c0858b228ac18b034b675aaae4b41ad19c826",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
