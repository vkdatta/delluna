export const name="filter-down";
export const id="dl_12163336445fc42c298e";
export const url=new URL("../icons/ui/search-filter-sort/filter-down/filter-down.svg?v=e67b61a7237281ec2427cb256f650ad27e967365b9f3f78142d8dea33994e57e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
