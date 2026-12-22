export const name="personal-bag-question-fill";
export const id="dl_9d6292a7dfb871f229f5";
export const url=new URL("../icons/finance-commerce/shopping-retail/personal-bag-question/personal-bag-question-fill.svg?v=af3e72150889cdfb32be8cca90b5005fbd8e52e325a3cfd5c9359cb10b77ba4f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
