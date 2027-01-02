export const name="inbox-text-fill";
export const id="dl_d0836ccc593f584ea37c";
export const url=new URL("../icons/communication/email/inbox-text/inbox-text-fill.svg?v=5cf46f4f17cc31e1984f1e4e987a115221710a7b8500fa89d077232a7ebac5b3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
