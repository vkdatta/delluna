export const name="folder-bold";
export const id="dl_cec3d4e41261436f9d7d";
export const url=new URL("../icons/bug-folder-icons/folder/folder-bold.svg?v=a0f9058e8c5fc125cf19cb4a019395fcf559b34a80ebe4c7bef508859543fbdd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
