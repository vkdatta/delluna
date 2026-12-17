export const name="folder-simple-lock-thin";
export const id="dl_a2daf7beb08144b48c6a";
export const url=new URL("../icons/files-storage/folders/folder-simple-lock/folder-simple-lock-thin.svg?v=22b99adb43aef4dd230348f1fdec8b3e37b93e8375901753500ccb72cc24841f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
