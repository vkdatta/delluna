export const name="gift-thin";
export const id="dl_a003b64c76d84b8ebab7";
export const url=new URL("../icons/finance-commerce/shopping-retail/gift/gift-thin.svg?v=eceac6e92e7e3e72e013259a795eda48c1e0548d731f910f63875deab4085363",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
