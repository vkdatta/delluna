export const name="call";
export const id="dl_a60a13be0945ee5f98b8";
export const url=new URL("../icons/communication/calls-contacts/call/call.svg?v=231e53f66805cc3d98b4f8532ac224eebb3d2e5afff5a5c596fcace6939e248b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
