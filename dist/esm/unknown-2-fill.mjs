export const name="unknown-2-fill";
export const id="dl_e3d4791671e9f7d7caa4";
export const url=new URL("../icons/ui/status-alerts/unknown-2/unknown-2-fill.svg?v=eee6e9bff1a88c375ae554fa40e1df2b4a8a7a542985552a64147b9fb4b700d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
