export const name="universal-currency-alt";
export const id="dl_c76c009198fda17c86a6";
export const url=new URL("../icons/finance-commerce/money-currency/universal-currency-alt/universal-currency-alt.svg?v=0e3026ce8f8220e65c2340b92f7246c192fdede690f72947b1e4c4eb59f29563",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
