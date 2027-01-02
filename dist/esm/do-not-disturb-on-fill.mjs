export const name="do-not-disturb-on-fill";
export const id="dl_c3c1610c6bbda75f520d";
export const url=new URL("../icons/ui/status-alerts/do-not-disturb-on/do-not-disturb-on-fill.svg?v=68303dd5abfdcab6c6442a1a5abf74ad7ebb5a6a0d5a68ecb8656c8e8af35b01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
