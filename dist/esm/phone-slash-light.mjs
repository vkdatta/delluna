export const name="phone-slash-light";
export const id="dl_3c015dc26d044bc9b5d2";
export const url=new URL("../icons/communication/calls-contacts/phone-slash/phone-slash-light.svg?v=796d337d1f79a73dbc72d5a67df27e6e39fa61d15883a42ae9189ecdbd7ed269",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
