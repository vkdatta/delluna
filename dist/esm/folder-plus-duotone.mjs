export const name="folder-plus-duotone";
export const id="dl_fd2042524b284af08c98";
export const url=new URL("../icons/files-storage/folders/folder-plus/folder-plus-duotone.svg?v=67510af4bf383cb4908e96da9c6a420a43ea6e11ec485bca9329440498f1302f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
