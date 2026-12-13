export const name="currency-dollar-thin";
export const id="dl_ca2f967e0dc948b49dd1";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar/currency-dollar-thin.svg?v=af586d1a7630a84e3ecf28a79b7907a13d0f4a6db8f45c0ed0e2d140251f0690",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
