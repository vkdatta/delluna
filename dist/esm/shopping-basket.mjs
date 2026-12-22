export const name="shopping-basket";
export const id="dl_af733b8082884e3d89fe";
export const url=new URL("../icons/finance-commerce/shopping-retail/shopping-basket/shopping-basket.svg?v=e5705781158602cbe5f30b84463c7731dfe66cc19624fffeff4b213341c54587",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
