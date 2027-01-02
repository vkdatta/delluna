export const name="ticket-bold";
export const id="dl_122246dd29b23740517d";
export const url=new URL("../icons/finance-commerce/shopping-retail/ticket/ticket-bold.svg?v=469612c545944a60057f116be736f2717731e7c9c08647cc64d5199f697afedb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
