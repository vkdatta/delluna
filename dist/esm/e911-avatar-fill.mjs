export const name="e911-avatar-fill";
export const id="dl_632ef258ba3c0a7c4857";
export const url=new URL("../icons/communication/calls-contacts/e911-avatar/e911-avatar-fill.svg?v=2817c78f815f515e3df92e2b06383396860df48e3ba1c5b5f02002b8d1d63534",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
