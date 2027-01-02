export const name="mediation-fill";
export const id="dl_3ea36c2dde99dc6b96a7";
export const url=new URL("../icons/misc/other/mediation/mediation-fill.svg?v=2cf8eb806f2cde8fd56e5433306e4542301183988359858bfee8f74b3b9c12ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
