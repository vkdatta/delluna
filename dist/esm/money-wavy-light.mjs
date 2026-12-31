export const name="money-wavy-light";
export const id="dl_2d7da22c58234b5693f1";
export const url=new URL("../icons/finance-commerce/money-currency/money-wavy/money-wavy-light.svg?v=de42fd494759ee4d9cdc30b7a9995fa8aed09887acc52ea36f807925d51592da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
