export const name="local_atm";
export const id="dl_b25fdb8669c13dc99257";
export const url=new URL("../icons/finance-commerce/money-currency/local_atm/local_atm.svg?v=be5f55d9c60b022aac80935d635ef547b263928406bc3d3a4d6e6915f620af56",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
