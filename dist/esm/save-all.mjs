export const name="save-all";
export const id="dl_59580d42e52d45e88e6a";
export const url=new URL("../icons/files-storage/transfer-archive/save-all/save-all.svg?v=f28933a1cefc01228b9b0a8df923c69dadc5ca149d4c7f6ba10c3ab98738bc13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
