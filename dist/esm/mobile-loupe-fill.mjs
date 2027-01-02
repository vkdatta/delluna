export const name="mobile-loupe-fill";
export const id="dl_9f3aca383bcdf3dd6b39";
export const url=new URL("../icons/mobile/phone/mobile-loupe/mobile-loupe-fill.svg?v=7137c69d6a538f17c3fad020669c1f14b1d3c8dc29d2490bae2c7d041c0c9ac2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
