export const name="box-arrow-down-fill";
export const id="dl_7adffea133694d18ac7d";
export const url=new URL("../icons/ui/layout-panels/box-arrow-down/box-arrow-down-fill.svg?v=badd86107e5304cb538c4389ff9efcb664929441c092a5bb2af71fa5710642c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
