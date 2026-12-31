export const name="watch-fill";
export const id="dl_b18a98ef64c1a62bec6e";
export const url=new URL("../icons/devices/tablets-wearables/watch/watch-fill.svg?v=c0d1400b8f8fb297ae55bd1f04ac19e6b3e5e11b37df1a15b348cd5d6befd24d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
