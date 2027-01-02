export const name="shopping-basket-fill";
export const id="dl_335ab03b8ec2b614efb6";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-basket/shopping-basket-fill.svg?v=599eb06ae60ed4cafb6a2c8610b0209dc4edafc7aff42dcf9a671dac54821f25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
