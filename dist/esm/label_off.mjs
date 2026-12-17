export const name="label_off";
export const id="dl_55e941329c4a50cc12c3";
export const url=new URL("../icons/finance-commerce/shopping-retail/label_off/label_off.svg?v=17ff9b1b2ad01fed66c6933e695ba177994a5270a93c7bbdc496232d9025ed1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
