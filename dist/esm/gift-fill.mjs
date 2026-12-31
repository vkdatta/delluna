export const name="gift-fill";
export const id="dl_d41d5de8032e4250a79b";
export const url=new URL("../icons/finance-commerce/shopping-retail/gift/gift-fill.svg?v=a75154d0e841a2ede50032b4d0e7f1375987367091a3786a36aeb5553626f7c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
