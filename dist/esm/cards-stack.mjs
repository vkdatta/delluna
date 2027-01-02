export const name="cards-stack";
export const id="dl_1f88454ec545711a4a3a";
export const url=new URL("../icons/finance-commerce/payments-cards/cards-stack/cards-stack.svg?v=a1f02c2fc1923c569f2ecd7d4c5e63e5aad791b356372d4be5d3018fd81a8949",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
