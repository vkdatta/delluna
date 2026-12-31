export const name="mode-standby";
export const id="dl_4e39ce76b91506c64886";
export const url=new URL("../icons/ui/selection-controls/mode-standby/mode-standby.svg?v=f0b5a61365411d8b2492132648742a3676ea18cb0ed3910ae782ef35c9099813",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
