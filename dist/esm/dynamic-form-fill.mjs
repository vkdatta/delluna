export const name="dynamic-form-fill";
export const id="dl_153ec07978cf290461e4";
export const url=new URL("../icons/files-storage/documents-notes/dynamic-form/dynamic-form-fill.svg?v=f66d9e154d603021d3ca41cc42bade41bf895c46dcdcc4bf8d83411b66aa8b3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
