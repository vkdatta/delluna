export const name="folder-git-2";
export const id="dl_d7261cf68c0c409ca0d1";
export const url=new URL("../icons/files-storage/folders/folder-git-2/folder-git-2.svg?v=94e2eeef3a03e0ca4333a52d02c939277143ff72ceb70d0d3f5bfc1aaf61b7b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
