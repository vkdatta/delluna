export const name="table-lamp";
export const id="dl_2acda5c1fac0fa84a649";
export const url=new URL("../icons/text-editing/tables/table-lamp/table-lamp.svg?v=c6cbb9567bc67dfc8679035a7f6292facafcd45326a534f7bd8bfc3d8216aead",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
