export const name="unknown-5-fill";
export const id="dl_e2ba6223fa23c99b0562";
export const url=new URL("../icons/ui/status-alerts/unknown-5/unknown-5-fill.svg?v=25279b3f0572dfe2464b732aa1c932d91e03b430a6bbd23a8a269fdcde4e29f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
