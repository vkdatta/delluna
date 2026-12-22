export const name="sim_card_lock-fill";
export const id="dl_3680be48f4d5a1d81352";
export const url=new URL("../icons/mobile/cellular-signal/sim_card_lock/sim_card_lock-fill.svg?v=52198a32600c4e1555bdf4d97c1554c473678a428dfe55404309703103c11e64",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
