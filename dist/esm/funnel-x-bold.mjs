export const name="funnel-x-bold";
export const id="dl_8ebb77a1f3e94588b1ef";
export const url=new URL("../icons/ui/search-filter-sort/funnel-x/funnel-x-bold.svg?v=f861daba58cff1bc7f4d481f3efa3fa0cde563250f0a0c5b41a8db0016679e58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
