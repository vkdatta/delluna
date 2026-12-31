export const name="gift-light";
export const id="dl_fe17e3214f89478f81bb";
export const url=new URL("../icons/finance-commerce/shopping-retail/gift/gift-light.svg?v=c0758d51733acbe07efd2bcc6d4817fd5410a241b0bb92e1b02910021f641360",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
