export const name="folder-light";
export const id="dl_8fec3c7e89a1430ca4cf";
export const url=new URL("../icons/bug-folder-icons/folder/folder-light.svg?v=eefb56bdba56387d5a82c9ae7dcf2e6e2fe526ba2344855179e2d17fd79113ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
