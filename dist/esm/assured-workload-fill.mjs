export const name="assured-workload-fill";
export const id="dl_d08d1c1240e511e89969";
export const url=new URL("../icons/finance-commerce/money-currency/assured-workload/assured-workload-fill.svg?v=586ca4cc0024ed587a9c96d8620a0b6510c0fe878db03fffd0ba229a0683fdcc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
