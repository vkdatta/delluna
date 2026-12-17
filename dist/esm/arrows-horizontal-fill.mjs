export const name="arrows-horizontal-fill";
export const id="dl_8806353c4725496188e0";
export const url=new URL("../icons/arrows/swap-sync/arrows-horizontal/arrows-horizontal-fill.svg?v=0a743ff8f42a1a364315e0bc4f4a7bd48763a1dc74a11cb9de0cbfff1aa9e7e5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
