export const name="folder-simple-minus-fill";
export const id="dl_e7ccba98752a4cbb8200";
export const url=new URL("../icons/files-storage/folders/folder-simple-minus/folder-simple-minus-fill.svg?v=e45afd2f2e26c2f70cc116ebbd7f57ec635b2cd063a55c4127df6c9dfdaa7d26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
