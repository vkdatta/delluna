export const name="mobile-tap-fill";
export const id="dl_4c7c4ea765033b533a2a";
export const url=new URL("../icons/mobile/phone/mobile-tap/mobile-tap-fill.svg?v=3ccad616e5f94249a6774da96492ea1353f250cd26b385ef43acb6875bdc375e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
