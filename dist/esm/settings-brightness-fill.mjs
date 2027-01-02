export const name="settings-brightness-fill";
export const id="dl_a1cf553757de4f2941f0";
export const url=new URL("../icons/ui/settings/settings-brightness/settings-brightness-fill.svg?v=596aebfd7d3386879403ceb0d8c2cf1c321c5bfe68473120efb0a1cdcb018590",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
