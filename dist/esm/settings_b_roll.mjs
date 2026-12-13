export const name="settings_b_roll";
export const id="dl_cb474915e69efba49d32";
export const url=new URL("../icons/ui/settings/settings_b_roll/settings_b_roll.svg?v=c3d437acea837344fd489dfd2beeb1528dbe74d0c5dbbcee00d59e4dca084086",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
