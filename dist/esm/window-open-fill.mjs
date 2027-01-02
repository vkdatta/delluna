export const name="window-open-fill";
export const id="dl_2c704b2e4358572b0668";
export const url=new URL("../icons/ui/windows-tabs/window-open/window-open-fill.svg?v=6f5bf3e780abbeee2a1f8899b3fb6dc2181f78381e843e51241746e7466105af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
