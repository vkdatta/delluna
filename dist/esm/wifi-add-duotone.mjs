export const name="wifi-add-duotone";
export const id="dl_68cf521998be4ea9a0b4";
export const url=new URL("../icons/wifi-icons/wifi-add/wifi-add-duotone.svg?v=da449d27c15113c239bc8b78abc21b1ea96dad1295b43dfc8a977ab89e12e90b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
