export const name="mode-standby";
export const id="dl_4e39ce76b91506c64886";
export const url=new URL("../icons/ui/selection-controls/mode-standby/mode-standby.svg?v=1ebf47d32edf6bc3a9e067c0bda13cd18e90580da3f5db2ca5906d89442a2c72",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
