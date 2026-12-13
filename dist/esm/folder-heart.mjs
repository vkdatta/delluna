export const name="folder-heart";
export const id="dl_1f4ecb58d6f34d62a8b9";
export const url=new URL("../icons/files-storage/folders/folder-heart/folder-heart.svg?v=584a925b043da14d84276feb473ead05a9ddcad651635b3b247c0016c473e475",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
