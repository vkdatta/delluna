export const name="perm-contact-calendar-fill";
export const id="dl_2d88281827c484fdee03";
export const url=new URL("../icons/communication/calls-contacts/perm-contact-calendar/perm-contact-calendar-fill.svg?v=76440a68a99cfa3c033bc3b453e881bf9e62796f476f7b08b7ab5b34e64b9c28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
