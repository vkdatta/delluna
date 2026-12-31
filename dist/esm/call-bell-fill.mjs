export const name="call-bell-fill";
export const id="dl_c8069c63da564a2a915e";
export const url=new URL("../icons/communication/calls-contacts/call-bell/call-bell-fill.svg?v=4560767b51a8b98980a75705a2187f6b9d6648d6b4e569743ddae3396fe0f04a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
