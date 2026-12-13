export const name="circle-euro";
export const id="dl_46d2ef1486a34daab166";
export const url=new URL("../icons/finance-commerce/money-currency/circle-euro/circle-euro.svg?v=43fba2c4ce0ed00918e11a17064e32b290df86fc0371f477cb5ba57d9c2ca9fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
