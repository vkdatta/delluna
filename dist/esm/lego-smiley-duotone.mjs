export const name="lego-smiley-duotone";
export const id="dl_28fff51333c94a558228";
export const url=new URL("../icons/leisure/games-toys/lego-smiley/lego-smiley-duotone.svg?v=48c1f87755e6f83c323e53bc50e5ae0ae4d4a5cb9a0e1096f10322c00dcdfe00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
