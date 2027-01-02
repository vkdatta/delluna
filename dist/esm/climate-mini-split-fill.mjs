export const name="climate-mini-split-fill";
export const id="dl_d12ae7942a2b12db0a78";
export const url=new URL("../icons/ui/layout-panels/climate-mini-split/climate-mini-split-fill.svg?v=cf2ca0c4d13cf409dc2c74ff2aa5517569b6264a4882c18f326e7eb05ea33835",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
