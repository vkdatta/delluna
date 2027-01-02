export const name="owl";
export const id="dl_75297cdf201a3290f187";
export const url=new URL("../icons/nature/animals-insects/owl/owl.svg?v=98cbbea72485b43d185dd269524aaaa3b6f0e09e8f8d5ef1022ac8b90fcf7e06",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
