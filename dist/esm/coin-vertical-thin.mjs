export const name="coin-vertical-thin";
export const id="dl_eda796eafde0403db215";
export const url=new URL("../icons/finance-commerce/money-currency/coin-vertical/coin-vertical-thin.svg?v=e6740cfc5c39c8f0f7925d9fd5b2555e6b25603f4a99a93405f52368264e00c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
