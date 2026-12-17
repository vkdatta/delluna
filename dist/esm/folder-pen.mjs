export const name="folder-pen";
export const id="dl_40efd0df2ecb40969074";
export const url=new URL("../icons/files-storage/folders/folder-pen/folder-pen.svg?v=1220294a6d6635859b5918c801088d3557e7a7f24488fbcf83a4d5c97a0b0d28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
