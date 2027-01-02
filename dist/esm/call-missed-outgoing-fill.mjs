export const name="call-missed-outgoing-fill";
export const id="dl_a874908e9a5c1c97bdf7";
export const url=new URL("../icons/communication/calls-contacts/call-missed-outgoing/call-missed-outgoing-fill.svg?v=ff4b2ff53f30678a832bdfd9de4675f97c0089279f4aecb772d4248161a30d94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
