export const name="currency-rub-bold";
export const id="dl_e2b97b7ace404467ae66";
export const url=new URL("../icons/finance-commerce/money-currency/currency-rub/currency-rub-bold.svg?v=bf93a47078edbe6ee38927dae7a38be1957cd30ec15ef255663087a803aa3280",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
