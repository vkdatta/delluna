export const name="e911-emergency-fill";
export const id="dl_e0168783cf6423e20a33";
export const url=new URL("../icons/communication/calls-contacts/e911-emergency/e911-emergency-fill.svg?v=fd9226a1f48e5db3583d1fa29fef2f22b70ba32c723bd9497d8b8e64ed3fd5bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
