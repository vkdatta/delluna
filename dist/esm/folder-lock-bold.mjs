export const name="folder-lock-bold";
export const id="dl_a35b7230857c45c3b5d6";
export const url=new URL("../icons/files-storage/folders/folder-lock/folder-lock-bold.svg?v=9d1bafde8f68985cdcf569a2c92c72bbc50cfd92fa6ba3501958caf81e759801",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
