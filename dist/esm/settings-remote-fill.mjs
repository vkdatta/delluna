export const name="settings-remote-fill";
export const id="dl_9a8173b89fb1ede00163";
export const url=new URL("../icons/ui/settings/settings-remote/settings-remote-fill.svg?v=de082208b8627d6fb0aef705253abaa158940556b3f5a99832f168ad3f517fb7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
