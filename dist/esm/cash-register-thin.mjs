export const name="cash-register-thin";
export const id="dl_b9a18f43dd3a45558ced";
export const url=new URL("../icons/finance-commerce/money-currency/cash-register/cash-register-thin.svg?v=259537d95b9c29be900385ad8ede12b3ce087a153ddf1a08f2234e7138abd3b5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
