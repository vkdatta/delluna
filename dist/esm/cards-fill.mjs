export const name="cards-fill";
export const id="dl_46bbc2d577914274a0d2";
export const url=new URL("../icons/finance-commerce/payments-cards/cards/cards-fill.svg?v=addf5631e69b977905c00b19fcd079194d3956b01c0fe4e749b13b4385fd1abb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
