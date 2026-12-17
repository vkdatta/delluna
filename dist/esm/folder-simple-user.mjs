export const name="folder-simple-user";
export const id="dl_c8f62b0596d64e7aa0f7";
export const url=new URL("../icons/files-storage/folders/folder-simple-user/folder-simple-user.svg?v=c98975f83edf8c89b4e10b053ca337ff38efc572e2db55d820ad144a85342eb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
