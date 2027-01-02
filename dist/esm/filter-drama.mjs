export const name="filter-drama";
export const id="dl_308f4a60383fbe0cd01b";
export const url=new URL("../icons/media/image-editing/filter-drama/filter-drama.svg?v=af8b456381f3f4471d73629e9d955e2a2af5dd92e7d0f2962d0252682cae6ad6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
