export const name="curtains-closed-fill";
export const id="dl_d84f94a701716ea27c4d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/curtains-closed/curtains-closed-fill.svg?v=068db09499b7faa3c01ef7c6bbbe0adb43e0f5a3b933a8afd3c1f1e22a1e61f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
