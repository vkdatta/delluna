export const name="move-selection-up-fill";
export const id="dl_acfa6cbcf999ef232acd";
export const url=new URL("../icons/arrows/move-resize/move-selection-up/move-selection-up-fill.svg?v=2cad03be2d78b6531fd02eaa8b4a9c401000921ae36a9c1357e26c3584feb354",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
