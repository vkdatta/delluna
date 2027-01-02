export const name="settings-input-antenna-fill";
export const id="dl_08c6ad39bcc1a6aa4ff4";
export const url=new URL("../icons/ui/settings/settings-input-antenna/settings-input-antenna-fill.svg?v=1379ec5d6fc947d2d89d81f970cd0d461315779ab525435d554a452a4acc65c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
