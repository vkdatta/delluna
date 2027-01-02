export const name="filter-drama-fill";
export const id="dl_ffa550b8018708a00304";
export const url=new URL("../icons/media/image-editing/filter-drama/filter-drama-fill.svg?v=064868cb051459220399f35ea5f60285adb6e6f51dfb506448a41579b636f68f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
