export const name="attribution-fill";
export const id="dl_f2cd6e83bb96efdef72f";
export const url=new URL("../icons/finance-commerce/advertising/attribution/attribution-fill.svg?v=c10d685e32f3c4ea07226379aa0420b7508b7f83349e963cbb202bf4de60ebe1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
