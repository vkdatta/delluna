export const name="currency-eur-thin";
export const id="dl_0f6ebe4062e944c3b232";
export const url=new URL("../icons/finance-commerce/money-currency/currency-eur/currency-eur-thin.svg?v=6cb51e4cbc2c5f2199970d32af1d6c55e8ef8daa9be49f5f6019b7e644d0259f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
