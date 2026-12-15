export const name="wifi-settings";
export const id="dl_dcdecddaf9bb4de49f77";
export const url=new URL("../icons/wifi-icons/wifi-settings/wifi-settings.svg?v=b6eaf75be47defb4e6561089dea14774a41e41e01eb1373db2f2872f0ce774c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
