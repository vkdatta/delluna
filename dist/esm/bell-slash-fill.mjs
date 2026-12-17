export const name="bell-slash-fill";
export const id="dl_26712cd2e3cc429ea93b";
export const url=new URL("../icons/ui/status-alerts/bell-slash/bell-slash-fill.svg?v=3d874ce4d52dcc3bd861d76f3b4b4e38d464fcfeef380a34181fe9ebe708fd02",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
