export const name="folder-symlink";
export const id="dl_eead05a4013d446aa8f3";
export const url=new URL("../icons/files-storage/folders/folder-symlink/folder-symlink.svg?v=a824ca361322a6869b062550b006354053ef970e9d8c9002f916750e21e3bfb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
