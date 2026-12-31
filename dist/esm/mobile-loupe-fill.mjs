export const name="mobile-loupe-fill";
export const id="dl_9f3aca383bcdf3dd6b39";
export const url=new URL("../icons/mobile/phone/mobile-loupe/mobile-loupe-fill.svg?v=2319a36849c1ca0260e3f12239fd14a3d0c2bb6f4640c81a38d3b817160ea2c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
