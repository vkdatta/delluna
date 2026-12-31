export const name="currency-ngn-bold";
export const id="dl_be4430c3a60546b39ab1";
export const url=new URL("../icons/finance-commerce/money-currency/currency-ngn/currency-ngn-bold.svg?v=212fa4cbf990eb8247760997f0e5eddcda415bf2301bde1937efdb031b1c0e95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
