export const name="e-mobiledata-badge-fill";
export const id="dl_96154d1ef3fdb9b69ada";
export const url=new URL("../icons/mobile/cellular-signal/e-mobiledata-badge/e-mobiledata-badge-fill.svg?v=0651a1e10a4c2607c5d4add6c6386b70862b97c9927d21acebb115533e7dfd45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
