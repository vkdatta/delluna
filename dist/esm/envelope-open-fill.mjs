export const name="envelope-open-fill";
export const id="dl_fedec23456b1466bb182";
export const url=new URL("../icons/communication/email/envelope-open/envelope-open-fill.svg?v=6a19ac1ad711fe2884c5e31bca52111d963c953f8323a4de883208f36220084a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
