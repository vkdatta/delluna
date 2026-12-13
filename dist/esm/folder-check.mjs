export const name="folder-check";
export const id="dl_4c0614fda5694c56bca9";
export const url=new URL("../icons/files-storage/folders/folder-check/folder-check.svg?v=5a2014a7321ffb3015fe1f4329edb2dce43a09ee457f92c199346be8ed60ac53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
