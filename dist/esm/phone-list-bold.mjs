export const name="phone-list-bold";
export const id="dl_2e34c9fc0d7443ddb57a";
export const url=new URL("../icons/communication/calls-contacts/phone-list/phone-list-bold.svg?v=a70f4749e94669431c27a2efc7742212934fe3b7211e011aec8a50517e5bf9e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
