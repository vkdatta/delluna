export const name="cloud-arrow-down";
export const id="dl_381b9cce44c748b9b146";
export const url=new URL("../icons/files-storage/cloud/cloud-arrow-down/cloud-arrow-down.svg?v=43051c611178ad50ccc43bcb4d6d327e750df977bcb89a3852574d89888c2d03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
