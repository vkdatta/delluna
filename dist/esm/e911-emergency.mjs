export const name="e911-emergency";
export const id="dl_38f48eec851baec4c981";
export const url=new URL("../icons/communication/calls-contacts/e911-emergency/e911-emergency.svg?v=0f62291c76d9d85bd9a87050ac1cf91434c4345c655c1916dde2da3cbdab3e8d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
