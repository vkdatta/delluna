export const name="currency-dollar-fill";
export const id="dl_1375f2dc26044b448108";
export const url=new URL("../icons/finance-commerce/money-currency/currency-dollar/currency-dollar-fill.svg?v=1f65790d4126ba939b5d2a51f84354a556df462cede03096ada151a780eca576",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
