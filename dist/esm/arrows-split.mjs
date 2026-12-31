export const name="arrows-split";
export const id="dl_9b769305c7bc42d49b91";
export const url=new URL("../icons/arrows/swap-sync/arrows-split/arrows-split.svg?v=6ad27cca24989a0b9aa4491aea2da46678f028162144849964f491f57934ac9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
