export const name="funnel-simple-x-duotone";
export const id="dl_0f8b9fae31e6411cb3ff";
export const url=new URL("../icons/ui/search-filter-sort/funnel-simple-x/funnel-simple-x-duotone.svg?v=5df26073c966ae7559db7a8cbcaf69b76da1c89f71a078612cb82b0758aa681c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
