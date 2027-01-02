export const name="settings-input-hdmi";
export const id="dl_f3b98d9145b20924700f";
export const url=new URL("../icons/ui/settings/settings-input-hdmi/settings-input-hdmi.svg?v=9ed3073d40f709cd39d893723a037d40d2040aafeb553bc94aec0c1d2a706da7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
