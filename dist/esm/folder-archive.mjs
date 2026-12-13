export const name="folder-archive";
export const id="dl_9bc99d87b9b94b76ac94";
export const url=new URL("../icons/files-storage/folders/folder-archive/folder-archive.svg?v=45f436f3442b89a4271f0e6f7ec94f1b251d6741fe0e7a0f91b7a5a249e340cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
