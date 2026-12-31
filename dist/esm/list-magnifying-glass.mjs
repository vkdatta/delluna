export const name="list-magnifying-glass";
export const id="dl_285efe0b6b1046d19827";
export const url=new URL("../icons/text-editing/lists/list-magnifying-glass/list-magnifying-glass.svg?v=23ec82aec6df8301f959eb9ef9020e3ea793fdd01fc6a23628d950833c5a855a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
