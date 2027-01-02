export const name="local-mall";
export const id="dl_e4f7e72e18726da67ed3";
export const url=new URL("../icons/finance-commerce/shopping-retail/local-mall/local-mall.svg?v=6319253181d301d2e7c1dfa24d1054528954a17f983e347a3e40d37e8ab50dcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
