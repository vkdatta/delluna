export const name="coins-bold";
export const id="dl_c268311cc09345b78e50";
export const url=new URL("../icons/finance-commerce/money-currency/coins/coins-bold.svg?v=96de33888e4f7fd3eef1a8aec20c2381a85a734c7a073a1dddcaff80e668ac31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
