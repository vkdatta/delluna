export const name="filter-none-fill";
export const id="dl_5656fa1a22a332cc7ae4";
export const url=new URL("../icons/media/image-editing/filter-none/filter-none-fill.svg?v=08bcb9fdda043c378e768fb95e7c68f5a39abba9584d96c9bc7a0947a5554b05",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
