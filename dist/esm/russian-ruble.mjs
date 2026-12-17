export const name="russian-ruble";
export const id="dl_520afd67b44845e89745";
export const url=new URL("../icons/finance-commerce/money-currency/russian-ruble/russian-ruble.svg?v=bc3bf489d1991d179b5057130bd642db64ef8461bdbe39b73bc15129d466be86",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
