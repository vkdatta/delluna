export const name="settings-input-hdmi-fill";
export const id="dl_76b00b2dff67e5d1a865";
export const url=new URL("../icons/ui/settings/settings-input-hdmi/settings-input-hdmi-fill.svg?v=3be4dec6e41b8c507ffadcb67018e3fc8a48de13024f36045a4f10a6d3387dbf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
