export const name="currency-inr-bold";
export const id="dl_2af8333488634982baf3";
export const url=new URL("../icons/finance-commerce/money-currency/currency-inr/currency-inr-bold.svg?v=d93df02f08d1adfb54ae137ad046018f9af7c63a2d35c5dfdc4b5a959908f85d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
