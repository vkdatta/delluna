export const name="folder-lock";
export const id="dl_13f4e6a09d574b52aba5";
export const url=new URL("../icons/files-storage/folders/folder-lock/folder-lock.svg?v=dddcf5ced33cd41f5da5f9f4e304abb04ed8a7b1a7d45d78f462c4b1b4c20bd5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
