export const name="contacts-fill";
export const id="dl_13282e74e1a607352682";
export const url=new URL("../icons/communication/calls-contacts/contacts/contacts-fill.svg?v=bf1ca52839f595c2b51381f4a861d2607a2de1f2d0f626547612bf062322ffdf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
