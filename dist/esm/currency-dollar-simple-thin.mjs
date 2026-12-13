export const name="currency-dollar-simple-thin";
export const id="dl_28276d2b827841df85e7";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar-simple/currency-dollar-simple-thin.svg?v=3f44844fdf07762e0a62ff2cb8020d306b77a5a0f6d59bf2e89158aa80ea8e6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
