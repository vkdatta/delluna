export const name="wifi-settings-duotone";
export const id="dl_3d68afcddfcd4324aee5";
export const url=new URL("../icons/wifi-icons/wifi-settings/wifi-settings-duotone.svg?v=2340966d7f6935e5d3e8fb293b4f1040f8046123e04f0d00fbeac0b1049eadfa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
