export const name="grid-3x3-fill";
export const id="dl_ee02cd53678ea9cf4708";
export const url=new URL("../icons/text-editing/tables/grid-3x3/grid-3x3-fill.svg?v=b99e99bae85e1ed2a48edadcf1631b33a7785a4f735636d24ff63e0c775aef73",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
