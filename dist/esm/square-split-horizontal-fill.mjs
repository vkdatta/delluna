export const name="square-split-horizontal-fill";
export const id="dl_18379ff6c102fdda7ce4";
export const url=new URL("../icons/ui/layout-panels/square-split-horizontal/square-split-horizontal-fill.svg?v=cb047582904dc8ae92fe8f4ff9d0bb31df3c74a64bd5b0bc68eb6b2df3445f25",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
