export const name="currency-eur-bold";
export const id="dl_689a196d792646dcad59";
export const url=new URL("../icons/finance-commerce/money-currency/currency-eur/currency-eur-bold.svg?v=b92d3a2ead74398560c5245be115535b60d5a2cf65aee566a9d6af00e37d6d29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
