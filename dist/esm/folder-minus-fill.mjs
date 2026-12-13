export const name="folder-minus-fill";
export const id="dl_0618795e50084ee1a605";
export const url=new URL("../icons/files-storage/folders/folder-minus/folder-minus-fill.svg?v=ce941456eef450e83a8ba772408ef662dd9edb1eb0ded95a6fa9441d079afb62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
