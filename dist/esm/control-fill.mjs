export const name="control-fill";
export const id="dl_e91bcbac9d0440d99ff9";
export const url=new URL("../icons/ui/settings/control/control-fill.svg?v=4047de0b22c7afe6111b7a7c624f7b96b28f34f2441df0194fcb9f9759718adf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
