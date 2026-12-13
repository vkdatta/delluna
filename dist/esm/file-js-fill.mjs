export const name="file-js-fill";
export const id="dl_869634fadb3948bda1e3";
export const url=new URL("../icons/files-storage/files/file-js/file-js-fill.svg?v=73095f3ab21999f4faf0b2cb25454acd75fcee4839f7773e0dce07a225c23177",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
