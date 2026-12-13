export const name="ticket-check";
export const id="dl_55f47d20a74f4cc191b5";
export const url=new URL("../icons/finance-commerce/shopping-retail/ticket-check/ticket-check.svg?v=1893b07c3ec0150fac2fb1ad9646a40bcdb891bdf4360fafb91afdd343e2112e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
