export const name="repartition-fill";
export const id="dl_fee5f3a740f79c01f88e";
export const url=new URL("../icons/development/code/repartition/repartition-fill.svg?v=e7fd97247a854a181f6f6f842db794df30f8d7aea54f466104f4cc4cc949fdd7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
