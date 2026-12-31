export const name="right-panel-open";
export const id="dl_dfc8adb04df6748f80df";
export const url=new URL("../icons/ui/layout-panels/right-panel-open/right-panel-open.svg?v=e235afad2e0463bf546bbada01e500ee0fae493eb1e70ad763b630060643f63a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
