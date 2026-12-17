export const name="phone-call-duotone";
export const id="dl_a15d4ff84b6d48969c52";
export const url=new URL("../icons/communication/calls-contacts/phone-call/phone-call-duotone.svg?v=e1d36d525f21b8e3b9b2232e8f376f313886462ab8d8301c0a221dfc2534730a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
