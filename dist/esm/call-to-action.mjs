export const name="call-to-action";
export const id="dl_73d854bc37d1c76253ca";
export const url=new URL("../icons/communication/calls-contacts/call-to-action/call-to-action.svg?v=793c7e536a76d64f0129081072cc3659c13cbb34b27bdae6e6f8ad2872c351c7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
