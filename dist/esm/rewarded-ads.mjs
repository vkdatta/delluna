export const name="rewarded-ads";
export const id="dl_b39e118a17f02046821b";
export const url=new URL("../icons/finance-commerce/advertising/rewarded-ads/rewarded-ads.svg?v=a9b08656463573e0ec001489f9877374d1c85e4aa57481b3ae6f8ba755690871",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
