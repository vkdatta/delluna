export const name="settings-fill";
export const id="dl_751e803ffa760c15b042";
export const url=new URL("../icons/ui/settings/settings/settings-fill.svg?v=511b1043d2497e962d654b83d238428b047d10242976806c38dc64cc5f6ec143",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
