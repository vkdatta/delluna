export const name="window-open";
export const id="dl_b30ee44311521ffdee2e";
export const url=new URL("../icons/ui/windows-tabs/window-open/window-open.svg?v=6a62b89ab6e303b7b2da438b4279629001dfc9207094b49d719420c749df472d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
