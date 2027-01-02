export const name="disabled-by-default-fill";
export const id="dl_9ed324481cb29827e502";
export const url=new URL("../icons/ui/selection-controls/disabled-by-default/disabled-by-default-fill.svg?v=e4755ed5cbdb26247887f8480bdabcca581e4ee2e1ddf221ea5de226ab841aac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
