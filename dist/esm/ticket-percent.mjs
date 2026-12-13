export const name="ticket-percent";
export const id="dl_00598cf03ae440fca640";
export const url=new URL("../icons/finance-commerce/shopping-retail/ticket-percent/ticket-percent.svg?v=fd799697868f0675aa30e74746db495dee01bf6aa027a4263027b388c7282c1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
