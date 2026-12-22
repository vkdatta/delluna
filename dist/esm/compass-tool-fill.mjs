export const name="compass-tool-fill";
export const id="dl_f14725cba0b34de5929b";
export const url=new URL("../icons/maps-places/navigation-compass/compass-tool/compass-tool-fill.svg?v=c2d6577786a6dc3e496e1734c72eb49993292b0056376d7f86e23c9aac4a6e99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
