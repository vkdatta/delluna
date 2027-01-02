export const name="saudi-riyal";
export const id="dl_d32ffcc0664f4b588035";
export const url=new URL("../icons/finance-commerce/money-currency/saudi-riyal/saudi-riyal.svg?v=b2498009efa0c8916c002ea2826da3a84c6980b311b63dfa1145f7edbc16d500",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
