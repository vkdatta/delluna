export const name="mop";
export const id="dl_0d28d2e1ebb840adae66";
export const url=new URL("../icons/smart-home/appliances-kitchen/mop/mop.svg?v=27ea8a727e494895b77d6602209249ee7a5ce04942ced1834af2cd3b78258394",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
