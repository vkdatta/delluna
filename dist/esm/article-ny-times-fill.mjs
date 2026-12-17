export const name="article-ny-times-fill";
export const id="dl_eb19570125a94e3e8f86";
export const url=new URL("../icons/files-storage/documents-notes/article-ny-times/article-ny-times-fill.svg?v=3a06236e5d67e90dab79cf1a1b9fad70a0f9558632f535f8d6d4a06cb52408cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
