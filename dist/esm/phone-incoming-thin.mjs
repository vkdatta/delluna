export const name="phone-incoming-thin";
export const id="dl_e19444ecc04e4b628e6a";
export const url=new URL("../icons/communication/calls-contacts/phone-incoming/phone-incoming-thin.svg?v=733e4347174f919490d35e03f40fe42d093af978c9013b03ab9d5fc5b8852c20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
