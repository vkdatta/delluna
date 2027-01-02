export const name="attribution-fill";
export const id="dl_f2cd6e83bb96efdef72f";
export const url=new URL("../icons/finance-commerce/advertising/attribution/attribution-fill.svg?v=b99b9e3343fbbfc9746762788dc37d31d294d048208dc2276de86e7c942f6397",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
