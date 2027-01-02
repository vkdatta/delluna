export const name="page-header-fill";
export const id="dl_102e1af16535763f083f";
export const url=new URL("../icons/files-storage/documents-notes/page-header/page-header-fill.svg?v=5183ba82fa671fcbb6a1e4641d922e790f3a49f7023fb69c66996be2e96d9622",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
