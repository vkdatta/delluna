export const name="folder-simple-plus-light";
export const id="dl_2df631921af7470f9356";
export const url=new URL("../icons/files-storage/folders/folder-simple-plus/folder-simple-plus-light.svg?v=e2a0588677597308438fdfd2ae2d40823b4f31faa9f3e5343e8c489a1c259942",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
