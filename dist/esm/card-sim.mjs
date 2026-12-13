export const name="card-sim";
export const id="dl_97e83d2f4e424120bdc8";
export const url=new URL("../icons/finance-commerce/payments-cards/card-sim/card-sim.svg?v=ccc6566008fe5e6c78470d37bfa2c1205897de771f5aca3f66dbc5db872b60be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
