export const name="redeem-fill";
export const id="dl_153147748f8c76d184e5";
export const url=new URL("../icons/finance-commerce/shopping-retail/redeem/redeem-fill.svg?v=30527d3bf682ec785ddc705a9731bbb204b46527dda090a1f4f7ffdde6600cb9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
