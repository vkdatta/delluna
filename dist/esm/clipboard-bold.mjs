export const name="clipboard-bold";
export const id="dl_a87998e9fb704b639900";
export const url=new URL("../icons/files-storage/documents-notes/clipboard/clipboard-bold.svg?v=eeaa86e550f037b7039b23ca4ad0d3732566229051487706f3f2797997bbb32d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
