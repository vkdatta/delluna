export const name="coin-vertical";
export const id="dl_e7d2b2f97c3a4da1a60a";
export const url=new URL("../icons/finance-commerce/money-currency/coin-vertical/coin-vertical.svg?v=a0f9b924412cdce7a52c19b0cc15743084677e76abe1ac8f2d46c11260681630",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
