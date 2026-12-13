export const name="phone-disconnect-light";
export const id="dl_3bdf602e165a4178a43a";
export const url=new URL("../icons/communication/calls-contacts/phone-disconnect/phone-disconnect-light.svg?v=4839e63f6cfd5dd98f073b894f2cc2a62a850191c013e079a96942a4d28b88db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
