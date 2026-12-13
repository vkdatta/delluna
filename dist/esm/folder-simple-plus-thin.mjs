export const name="folder-simple-plus-thin";
export const id="dl_51db32cdc2004c4cb348";
export const url=new URL("../icons/files-storage/folders/folder-simple-plus/folder-simple-plus-thin.svg?v=bc66ac5aefba18422b8bf59471f61093aa38dfbbd13409bb36bd15776f26d9d5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
