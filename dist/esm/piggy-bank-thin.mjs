export const name="piggy-bank-thin";
export const id="dl_b05da103dac04d51b0c8";
export const url=new URL("../icons/finance-commerce/money-currency/piggy-bank/piggy-bank-thin.svg?v=26efc462efa4170dc4ad0fbd49581a76c854f182527673015ff46cbf984cb282",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
